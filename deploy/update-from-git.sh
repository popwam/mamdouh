#!/usr/bin/env bash
set -euo pipefail

BRANCH="${BRANCH:-main}"
APP_NAME="${APP_NAME:-mamdouh-kemisha-site}"

git fetch origin "$BRANCH"
git checkout "$BRANCH"
git pull --ff-only origin "$BRANCH"
npm ci
npm run lint
npm run build
npm run prepare:standalone
pm2 startOrReload ecosystem.config.cjs --update-env
pm2 save

echo "$APP_NAME updated successfully from origin/$BRANCH"
