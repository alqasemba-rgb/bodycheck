#!/bin/bash
# Copy the live Body Check site (main branch) into the native shells. Run from this folder.
set -e
SRC="${1:-../bodycheck-web}"
for D in ios/App/App/public android/app/src/main/assets/public; do
  rm -rf "$D"; mkdir -p "$D"
  (cd "$SRC" && tar --exclude=.git --exclude=qa --exclude=functions --exclude=README.md --exclude=_headers -cf - .) | (cd "$D" && tar -xf -)
  cp app-shim.js "$D/"
  for f in "$D/index.html" "$D/exercises.html"; do grep -q app-shim "$f" || sed -i.bak '0,/<head>/s#<head>#<head><script src="app-shim.js"></script>#' "$f"; rm -f "$f.bak"; done
done
cp ios-capacitor.config.json ios/App/App/capacitor.config.json
cp android-capacitor.config.json android/app/src/main/assets/capacitor.config.json
echo "web copied"
