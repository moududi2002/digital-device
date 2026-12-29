#!/usr/bin/env bash
# VPS এ নতুন ধাপ আনতে:  bash /var/www/digital-device/deploy/update.sh
set -euo pipefail
cd "$(dirname "$0")/.."
git pull --ff-only
npm ci
npm test
npm run build
echo "হয়ে গেছে: $(git log -1 --format='%h %s')"
