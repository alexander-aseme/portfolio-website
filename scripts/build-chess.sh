#!/usr/bin/env bash
# Rebuilds the chess game with Emscripten and copies it into public/chess/,
# where /projects/chess-engine embeds it.
#
#   scripts/build-chess.sh [path/to/Chess]     (default: ../Chess)
#
# Needs Emscripten on the PATH (brew install emscripten, or source emsdk_env.sh).
set -euo pipefail

here="$(cd "$(dirname "$0")/.." && pwd)"
chess="$(cd "${1:-$here/../Chess}" && pwd)"

emcmake cmake -S "$chess" -B "$chess/build-web" -DCMAKE_BUILD_TYPE=Release
cmake --build "$chess/build-web" -j

mkdir -p "$here/public/chess"
for f in chess.js chess.wasm chess.data engine_worker.js engine_worker.wasm; do
  cp "$chess/build-web/$f" "$here/public/chess/"
done
echo "Copied web build to public/chess/"
