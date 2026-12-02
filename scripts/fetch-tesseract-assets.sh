#!/bin/sh
# Self-host Tesseract.js worker, WASM core and language data under public/tesseract
# so OCR does not depend on cdn.jsdelivr.net at runtime (blocked on some networks).
# Worker and core are copied from node_modules; language data is downloaded once.
set -e
OUT=${1:-public/tesseract}
LANGS="eng rus chi_sim chi_tra jpn jpn_vert kor spa fra deu por ara hun ori"
mkdir -p "$OUT/core" "$OUT/lang"
cp node_modules/tesseract.js/dist/worker.min.js "$OUT/"
for f in tesseract-core.wasm.js tesseract-core-simd.wasm.js tesseract-core-lstm.wasm.js tesseract-core-simd-lstm.wasm.js; do
  cp "node_modules/tesseract.js-core/$f" "$OUT/core/"
done
for l in $LANGS; do
  [ -s "$OUT/lang/$l.traineddata.gz" ] && continue
  wget -q -O "$OUT/lang/$l.traineddata.gz" \
    "https://cdn.jsdelivr.net/npm/@tesseract.js-data/$l/4.0.0_best_int/$l.traineddata.gz"
done
echo "tesseract assets ready in $OUT"
