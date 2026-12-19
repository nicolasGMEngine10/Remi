#!/bin/sh
# Copy the app and the local test page to a folder the preview web server can read.
# macOS blocks the preview's server from reading files in ~/Desktop, so it serves a copy.
# Usage: tools/local-test/sync.sh <target-folder>   (run from the repo root)
set -e
target="${1:?usage: tools/local-test/sync.sh <target-folder>}"
mkdir -p "$target/tools"
rm -rf "$target/app" "$target/tools/local-test"
cp -R app "$target/app"
cp -R tools/local-test "$target/tools/local-test"
echo "Synced to $target. Open http://127.0.0.1:8765/tools/local-test/"
