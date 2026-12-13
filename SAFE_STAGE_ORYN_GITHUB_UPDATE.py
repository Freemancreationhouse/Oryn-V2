#!/usr/bin/env python3
"""Safe, selective update for the existing ORYN GitHub checkout.
Preflights all changed/additional source before making any writes.
Does not touch settings/state, local patterns, Git history or unmanaged files.
"""
from pathlib import Path
import json,hashlib,argparse,shutil,datetime,sys

def checksum(b):return hashlib.sha256(b).hexdigest()
def main():
    parser=argparse.ArgumentParser(description='Stage only approved ORYN Studio lighting UI source updates.')
    parser.add_argument('--target',required=True,help='Existing checked-out ORYN Git repo folder')
    args=parser.parse_args()
    here=Path(__file__).resolve().parent
    target=Path(args.target).expanduser().resolve()
    if not (target/'.git').exists():sys.exit('STOP: target must be your ORYN Git checkout containing .git')
    doc=json.loads((here/'ORYN_FINAL_LIGHTING_MANIFEST.json').read_text())
    changes=doc['modified']+doc['added']
    problems=[];pending=[]
    for e in changes:
        rel=Path(e['path'])
        if rel.is_absolute() or '..' in rel.parts:problems.append('Invalid relative path: '+str(rel));continue
        src=here/rel; dst=target/rel
        if not src.is_file() or checksum(src.read_bytes())!=e['updated_sha256']:
            problems.append('Release payload mismatch: '+str(rel));continue
        if dst.exists():
            if not dst.is_file():problems.append('Not a file: '+str(dst));continue
            current=checksum(dst.read_bytes())
            if current==e['updated_sha256']:continue
            if current!=e.get('original_sha256'):
                problems.append('Local file differs from tested baseline: '+str(rel));continue
        pending.append((src,dst,rel))
    if problems:
        print('STOPPED — no files modified. Preserve your current installation.')
        for p in problems:print('  ',p)
        sys.exit(2)
    if not pending:
        print('Already up to date; no source files copied.');return
    backup=target.parent/(target.name+'_pre_ORYN_LIGHTING_'+datetime.datetime.now().strftime('%Y%m%d_%H%M%S'))
    for src,dst,rel in pending:
        if dst.is_file():
            dest=backup/rel;dest.parent.mkdir(parents=True,exist_ok=True);shutil.copy2(dst,dest)
    print('Source backups at',backup if backup.exists() else '(new files only)')
    for src,dst,rel in pending:
        dst.parent.mkdir(parents=True,exist_ok=True)
        shutil.copy2(src,dst)
        print('Staged:',rel)
    print('DONE: inspect git status/diff; commit and push deliberately. Your Pi is NOT updated yet.')

if __name__=='__main__':main()
