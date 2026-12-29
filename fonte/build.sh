#!/bin/bash
# monta tudo: sh build.sh <pasta de saída do index.html do artifact>
set -e
set -o pipefail
python -X utf8 mk_all.py | tail -1
for f in chk*.js; do node --check "$f" || exit 1; done
cp estudo-pcpe.html "$1/index.html"
python -X utf8 mk_app.py | tail -1
rm -f chk*.js estudo-pcpe.html
