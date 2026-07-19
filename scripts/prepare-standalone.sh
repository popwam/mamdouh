#!/usr/bin/env bash
set -euo pipefail

test -f .next/standalone/server.js || {
  echo "Standalone build not found. Run: npm run build"
  exit 1
}

rm -rf .next/standalone/public .next/standalone/.next/static
cp -R public .next/standalone/public
mkdir -p .next/standalone/.next
cp -R .next/static .next/standalone/.next/static

echo "Standalone runtime is ready in .next/standalone"
