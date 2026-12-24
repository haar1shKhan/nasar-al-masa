"""python stamp.py (from the project root): gives the lobby files a new version when any of them changed.
Browsers keep these files for a day. Without a new address they could mix old textures with a new model."""
import hashlib,pathlib
d=pathlib.Path('public/hero/lobby'); h=hashlib.sha1()
for f in sorted(d.rglob('*')):
    if f.is_file(): h.update(f.relative_to(d).as_posix().encode()); h.update(f.read_bytes())
pathlib.Path('src/components/hero/lobby-version.ts').write_text(f'// Written by tools/hero-lobby/stamp.py. Run it after changing anything in public/hero/lobby.\nexport const LOBBY_VERSION = "{h.hexdigest()[:8]}";\n',encoding='utf8',newline='\n'); print(h.hexdigest()[:8])
