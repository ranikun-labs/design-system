#!/bin/bash
cd "$(dirname "$0")"
python3 - <<'PY'
s=open('shell.html').read()
css=open('base.css').read()+open('dirs.css').read()
js=open('screens.js').read()+open('app.js').read()
s=s.replace('/*CSS*/',css).replace('/*JS*/',js).replace('<!--SPRITE-->',open('sprite.html').read())
open('../design-exploration.html','w').write(s)
PY
