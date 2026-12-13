"""Approved ORYN Studio UI action and live queue ordering contract (offline only).

All controller state is fake; these tests send zero motor commands.
"""
import ast
import asyncio
import logging
import os
from pathlib import Path
from types import SimpleNamespace

import pytest
from fastapi import HTTPException

ROOT = Path(__file__).resolve().parents[2]


def isolate(relative, name, ns):
    source = ROOT / relative
    module = ast.parse(source.read_text())
    func = next(x for x in module.body if isinstance(x, ast.AsyncFunctionDef) and x.name == name)
    func.decorator_list = []
    env = {'__builtins__': __builtins__, **ns}
    exec(compile(ast.fix_missing_locations(ast.Module(body=[func], type_ignores=[])), str(source), 'exec'), env)
    return env[name]


def setup(tmp_path):
    patt = tmp_path / 'patterns'
    patt.mkdir()
    for f in ('star.thr', 'mandala.thr', 'spiral.thr', 'wave.thr'):
        (patt / f).write_text('0 0\n1 0.5\n')
    machine = SimpleNamespace(
        conn=SimpleNamespace(is_connected=lambda: True),
        position_reference_verified=True,
        motion_position_uncertain=False,
        current_playlist=[str(patt / 'star.thr'), str(patt / 'spiral.thr')],
        current_playlist_index=0,
        current_playing_file=str(patt / 'star.thr'),
        playlist_mode='single',
        theta_revolution_units=81.3, rho_travel_units=51.002, gear_ratio=10,
        _next_up_no_clean_start=1,
    )
    lock = SimpleNamespace(locked=lambda: True)
    pm = SimpleNamespace(THETA_RHO_DIR=str(patt), get_pattern_lock=lambda: lock)
    ns = dict(state=machine, os=os, pattern_manager=pm, HTTPException=HTTPException,
              normalize_file_path=lambda x: x.removeprefix('./patterns/').removeprefix('patterns/'),
              logger=logging.getLogger('oryn-studio-contract'), NextUpRequest=SimpleNamespace)
    return machine, isolate('main.py','queue_next_pattern',ns)


def test_play_next_inserts_immediately_after_current_without_moving_motor(tmp_path):
    state, route = setup(tmp_path)
    result = asyncio.run(route(SimpleNamespace(file_name='mandala.thr', position='next')))
    assert result['pending'] == ['mandala.thr', 'spiral.thr']
    assert result['position'] == 'next'
    assert state.current_playlist_index == 0
    assert state.current_playlist[0].endswith('star.thr')
    assert state._next_up_no_clean_start == 1
    assert (state.theta_revolution_units, state.rho_travel_units, state.gear_ratio) == (81.3, 51.002, 10)


def test_append_is_fifo_priority_is_immediate_and_repeated_priority_is_latest_first(tmp_path):
    state, route = setup(tmp_path)
    asyncio.run(route(SimpleNamespace(file_name='mandala.thr', position='end')))
    assert state.current_playlist[-1].endswith('mandala.thr')
    asyncio.run(route(SimpleNamespace(file_name='wave.thr', position='next')))
    assert [Path(f).name for f in state.current_playlist] == ['star.thr', 'wave.thr', 'spiral.thr', 'mandala.thr']


def test_reject_invalid_priority_traversal_disconnection_uncertain_position(tmp_path):
    state, route = setup(tmp_path)
    with pytest.raises(HTTPException) as error:
        asyncio.run(route(SimpleNamespace(file_name='mandala.thr', position='immediate')))
    assert error.value.status_code == 400
    with pytest.raises(HTTPException):
        asyncio.run(route(SimpleNamespace(file_name='../mandala.thr', position='next')))
    state.position_reference_verified = False
    with pytest.raises(HTTPException) as error:
        asyncio.run(route(SimpleNamespace(file_name='mandala.thr', position='next')))
    assert error.value.status_code == 409
    state.position_reference_verified=True
    state.conn=SimpleNamespace(is_connected=lambda: False)
    with pytest.raises(HTTPException) as error:
        asyncio.run(route(SimpleNamespace(file_name='mandala.thr', position='next')))
    assert error.value.status_code == 409


def test_busy_or_full_queue_rejected_without_touching_current(tmp_path):
    state, route = setup(tmp_path)
    state.current_playlist += [state.current_playlist[0]] * 11
    original = list(state.current_playlist)
    with pytest.raises(HTTPException) as error:
        asyncio.run(route(SimpleNamespace(file_name='mandala.thr', position='next')))
    assert error.value.status_code == 409
    assert state.current_playlist == original
    state.current_playlist = original[:2]
    state.current_playing_file = None
    with pytest.raises(HTTPException):
        asyncio.run(route(SimpleNamespace(file_name='mandala.thr', position='next')))


def test_ui_surface_preserves_routes_and_displays_direct_controls():
    source=(ROOT/'frontend/v2-native/oryn-v2-live.js').read_text()
    built=(ROOT/'static/dist/oryn-v2-live.js').read_text()
    assert source==built
    for required in ('data-action="pattern-queue"','data-action="pattern-next"',
                     'data-action="run-quick-queue"','data-action="next-priority"',
                     "async function safePrepareAndRun(kind)","if(kind==='quick-queue')",
                     "if(!S.status?.physical_home_verified||S.status?.position_uncertain)",
                     "await api('/api/motion/reference-status')", "await api('/api/motion/confirm-home'",
                     "async function persistQuickQueue", "async function loadQuickQueue",
                     "'/api/v2/queue/next'", "run_mode:'single'", "clear_pattern:'none'"):
        assert required in source, required
    assert 'data-oryn-design' in source
    assert 'oryn-studio-logo.png' in source
    assert (ROOT/'static/oryn-studio-logo.png').is_file()
    assert (ROOT/'frontend/v2-native/index.html').read_bytes()==(ROOT/'static/dist/index.html').read_bytes()
    assert (ROOT/'frontend/v2-native/oryn-v2.css').read_bytes()==(ROOT/'static/dist/oryn-v2.css').read_bytes()
