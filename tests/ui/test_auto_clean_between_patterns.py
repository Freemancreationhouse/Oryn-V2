"""Physical-motion-free tests for ORYN's position-aware queue transitions.

Never connect a controller; all command execution is replaced with fakes.
"""
import asyncio
import ast
import os
import random
import logging
import math
import time
import types
from pathlib import Path
from types import SimpleNamespace

import pytest
# Load only the functions under test. No application import, serial driver,
# controller connection or live motion may occur during these tests.
root=Path(__file__).resolve().parents[2]
source=ast.parse((root/'modules/core/pattern_manager.py').read_text())
selected={'first_rho_from_thr','choose_position_aware_clean','run_theta_rho_files', 'is_clear_pattern'}
nodes=[n for n in source.body if isinstance(n, (ast.FunctionDef,ast.AsyncFunctionDef)) and n.name in selected]
pm=types.ModuleType('oryn_queue_motion_free_contract')
pm.__dict__.update(os=os, asyncio=asyncio, random=random, time=time, logger=logging.getLogger('queue-tests'), isnan=math.isnan, isinf=math.isinf, progress_update_task=None)
exec(compile(ast.fix_missing_locations(ast.Module(body=nodes,type_ignores=[])),str(root/'modules/core/pattern_manager.py'),'exec'),pm.__dict__)


def make_thr(p: Path, start: float, end: float = None):
    end = start if end is None else end
    p.write_text(f'0.0 {start:.6f}\n1.0 {end:.6f}\n', encoding='utf-8')
    return str(p)


def test_clean_direction_from_outer_endpoint_to_inner_start(tmp_path):
    nxt = make_thr(tmp_path / 'next.thr', .15)
    assert pm.choose_position_aware_clean(.91, nxt) == 'clear_from_out'


def test_clean_direction_from_center_endpoint_to_outer_start(tmp_path):
    nxt = make_thr(tmp_path / 'next.thr', .9)
    assert pm.choose_position_aware_clean(.08, nxt) == 'clear_from_in'


def test_clean_direction_minimizes_total_radial_reposition(tmp_path):
    nxt = make_thr(tmp_path / 'next.thr', .9)
    assert pm.choose_position_aware_clean(.9, nxt) == 'clear_from_out'
    assert pm.choose_position_aware_clean(.5, nxt) == 'clear_from_in'


@pytest.mark.parametrize('rho', [None, float('nan'), float('inf'), -0.01, 1.01, 'invalid'])
def test_unknown_endpoint_blocks_auto_clean(tmp_path, rho):
    nxt = make_thr(tmp_path / 'next.thr', .5)
    assert pm.choose_position_aware_clean(rho, nxt) is None


@pytest.mark.parametrize('contents', ['', 'invalid\n', '0.0 1.20\n', '0.0 nan\n'])
def test_bad_next_pattern_blocks_auto_clean(tmp_path, contents):
    nxt = tmp_path / 'next.thr'
    nxt.write_text(contents)
    assert pm.choose_position_aware_clean(.5, str(nxt)) is None


def test_bundled_spirals_cover_full_radius_and_direction():
    root = Path(__file__).resolve().parents[2]
    def rhos(name):
        pts = [line.split() for line in (root / 'patterns' / name).read_text().splitlines() if line.strip()]
        return float(pts[0][1]), float(pts[-1][1]), len(pts)
    inner = rhos('clear_from_in.thr')
    outer = rhos('clear_from_out.thr')
    assert inner[0] <= .01 and inner[1] >= .99
    assert outer[0] >= .99 and outer[1] <= .01
    assert inner[2] > 1000 and outer[2] > 1000


async def simulate(monkeypatch, tmp_path, *, enabled=True, verified=True,
                   connector=True, first_success=True, has_clear=True):
    a = make_thr(tmp_path / 'first.thr', .55, .95)
    b = make_thr(tmp_path / 'second.thr', .10, .25)
    s = SimpleNamespace(
        stop_requested=False, dw_led_last_activity_time=0.0,
        playlist_mode=None, current_playlist_index=None, current_playlist=None,
        pause_time_remaining=0, original_pause_time=None,
        patterns_since_last_home=0, auto_clean_between_patterns=enabled,
        motion_position_uncertain=False, position_reference_verified=verified,
        conn=SimpleNamespace(is_connected=lambda: connector), current_rho=.5,
        current_playing_file=None, execution_progress=None,
        scheduled_pause_finish_pattern=False, auto_home_enabled=False,
        skip_requested=False, save=lambda: None,
    )
    events=[]
    async def fake_pattern(path, *, is_playlist, clear_pattern, cache_data):
        events.append((Path(path).name, clear_pattern))
        if Path(path).name == 'first.thr':
            s.current_rho=.95
            return first_success
        s.current_rho=.25
        return True
    async def fake_broadcast():
        await asyncio.Event().wait()
    async def fake_idle(*args, **kwargs):
        pass
    def fake_clear(mode, *args, **kwargs):
        return str(tmp_path / 'clean.thr') if has_clear else None
    (tmp_path / 'clean.thr').write_text('0.0 1.0\n0.0 0.0\n')
    monkeypatch.setattr(pm, 'state', s, raising=False)
    monkeypatch.setattr(pm, 'run_theta_rho_file', fake_pattern, raising=False)
    monkeypatch.setattr(pm, 'broadcast_progress', fake_broadcast, raising=False)
    monkeypatch.setattr(pm, 'start_idle_led_timeout', fake_idle, raising=False)
    monkeypatch.setattr(pm, 'get_clear_pattern_file', fake_clear, raising=False)
    monkeypatch.setattr(pm, 'progress_update_task', None)
    await pm.run_theta_rho_files([a,b], pause_time=0, clear_pattern=None)
    return events, s


@pytest.mark.asyncio
async def test_cleans_after_first_pattern_not_before(monkeypatch, tmp_path):
    events, s=await simulate(monkeypatch,tmp_path)
    assert events == [('first.thr', None),('second.thr','clear_from_out')]
    assert not s.stop_requested


@pytest.mark.asyncio
async def test_opt_out_allows_deliberate_overlap(monkeypatch,tmp_path):
    events, s=await simulate(monkeypatch,tmp_path,enabled=False)
    assert events == [('first.thr',None),('second.thr',None)]
    assert not s.stop_requested


@pytest.mark.asyncio
async def test_first_pattern_failure_blocks_clean_and_next(monkeypatch,tmp_path):
    events, _=await simulate(monkeypatch,tmp_path,first_success=False)
    assert events == [('first.thr',None)]


@pytest.mark.asyncio
async def test_unverified_position_blocks_clean_and_next(monkeypatch,tmp_path):
    events,s=await simulate(monkeypatch,tmp_path,verified=False)
    assert events == [('first.thr',None)]
    assert s.stop_requested


@pytest.mark.asyncio
async def test_disconnected_controller_blocks_clean_and_next(monkeypatch,tmp_path):
    events,s=await simulate(monkeypatch,tmp_path,connector=False)
    assert events == [('first.thr',None)]
    assert s.stop_requested


@pytest.mark.asyncio
async def test_missing_cleaning_file_blocks_next(monkeypatch,tmp_path):
    events,s=await simulate(monkeypatch,tmp_path,has_clear=False)
    assert events == [('first.thr',None)]
    assert s.stop_requested


def test_quick_queue_legacy_skip_does_not_bypass_auto_clean():
    source=(Path(__file__).resolve().parents[2]/'modules/core/pattern_manager.py').read_text()
    assert 'automatic_transition = (previous_main_completed' in source
    assert 'selected_clear = choose_position_aware_clean(state.current_rho, file_path)' in source


def test_locked_approved_frontend_synchronized():
    root=Path(__file__).resolve().parents[2]
    assert (root/'frontend/v2-native/oryn-v2-live.js').read_bytes()==(root/'static/dist/oryn-v2-live.js').read_bytes()
    assert (root/'frontend/v2-native/oryn-v2.css').read_bytes()==(root/'static/dist/oryn-v2.css').read_bytes()
