#!/usr/bin/env python3
"""Fail-closed patch installer for an existing ORYN GitHub checkout.

Usage from the unpacked release's `oryn` folder:
  python SAFE_STAGE_ORYN_UNIVERSAL_UPDATE.py --target PATH
  python SAFE_STAGE_ORYN_UNIVERSAL_UPDATE.py --target PATH --apply

The default is a dry run. Never copies runtime settings, .git or patterns.
"""
import argparse
import datetime
import hashlib
import json
from pathlib import Path
import shutil
import sys


def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def main():
    arg = argparse.ArgumentParser()
    arg.add_argument('--target', required=True, help='Your existing ORYN GitHub checkout root')
    arg.add_argument('--apply', action='store_true', help='Apply after validating all files')
    args = arg.parse_args()
    here = Path(__file__).resolve().parent
    target = Path(args.target).expanduser().resolve()
    if not (target/'.git').exists() or not (target/'main.py').is_file():
        sys.exit('STOP: --target must be an existing ORYN Git checkout with .git and main.py')
    manifest = json.loads((here/'ORYN_STUDIO_UNIVERSAL_WORKFLOW_MANIFEST.json').read_text())
    changes = manifest['modified'] + manifest['added']
    problems = []
    pending = []
    for record in changes:
        rel = Path(record['path'])
        if rel.is_absolute() or '..' in rel.parts or not rel.parts:
            problems.append('Unsafe path: '+str(rel)); continue
        src, dst = here/rel, target/rel
        if not src.is_file() or sha(src) != record['updated_sha256']:
            problems.append('Release source hash mismatch: '+str(rel)); continue
        if dst.exists():
            if dst.is_symlink() or not dst.is_file():
                problems.append('Refusing nonregular destination: '+str(rel)); continue
            current = sha(dst)
            if current == record['updated_sha256']:
                continue
            if current != record.get('original_sha256'):
                problems.append('Unknown local edit/different baseline: '+str(rel)); continue
        pending.append((src, dst, rel))
    if problems:
        print('STOPPED: no files modified.'); print('\n'.join(problems)); sys.exit(2)
    if not pending:
        print('ALREADY UP TO DATE: no changes needed.'); return
    print('Preflight PASS. Files to stage:')
    for _, _, rel in pending: print(' ', rel)
    if not args.apply:
        print('DRY RUN: add --apply to stage; no files modified.'); return
    backup = target.parent/(target.name+'_before_universal_workflow_'+
                            datetime.datetime.now().strftime('%Y%m%d_%H%M%S'))
    # Copy all backups BEFORE changing any destination files.
    for src, dst, rel in pending:
        if dst.exists():
            out = backup/rel; out.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(dst,out)
    try:
        for src,dst,rel in pending:
            dst.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(src,dst)
            print('Staged:', rel)
    except Exception as exc:
        print('COPY INTERRUPTED:', exc)
        print('Existing changed-file backups:', backup)
        sys.exit(3)
    print('STAGED. Review git diff, commit and push manually.')
    print('Changed-file backups:', backup if backup.exists() else 'none (new files only)')

if __name__ == '__main__':
    main()
