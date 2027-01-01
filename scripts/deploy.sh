#!/usr/bin/env bash
# Rebuild the Markdown library, then deploy the static site to Cloudflare.
# Worker name comes from the working directory name ("railway-prep").
# URL: https://railway-prep.hackathon-hub.workers.dev
# Reminder: bump VERSION in sw.js before deploying so installed phones get the new build.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
node "$ROOT/scripts/build-md.mjs"
TMP="$(mktemp -d)"
mkdir -p "$TMP/railway-prep/site"
rsync -a --exclude '.DS_Store' --exclude 'scripts' --exclude 'assets' "$ROOT/" "$TMP/railway-prep/site/"
cd "$TMP/railway-prep"
cf deploy "$TMP/railway-prep/site"
