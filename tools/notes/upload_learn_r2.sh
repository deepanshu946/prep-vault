#!/usr/bin/env bash
# Sync web/public/learn/ to Cloudflare R2 with immutable CDN cache headers for binaries
# and short cache headers for JSON manifests (summary.json + index/*.json).
#
# Required env vars (never commit secrets!):
#   R2_ACCOUNT_ID          Cloudflare account ID
#   R2_BUCKET              R2 bucket name (e.g. prepvault-learn)
#   AWS_ACCESS_KEY_ID      R2 API token Access Key ID (Object Read & Write)
#   AWS_SECRET_ACCESS_KEY  R2 API token Secret Access Key
#
# Usage:
#   R2_ACCOUNT_ID=... R2_BUCKET=prepvault-learn \
#   AWS_ACCESS_KEY_ID=... AWS_SECRET_ACCESS_KEY=... \
#   bash tools/notes/upload_learn_r2.sh [--dryrun]
set -euo pipefail

: "${R2_ACCOUNT_ID:?Set R2_ACCOUNT_ID}"
: "${R2_BUCKET:?Set R2_BUCKET}"
: "${AWS_ACCESS_KEY_ID:?Set AWS_ACCESS_KEY_ID}"
: "${AWS_SECRET_ACCESS_KEY:?Set AWS_SECRET_ACCESS_KEY}"

DRYRUN=()
if [[ "${1:-}" == "--dryrun" || "${1:-}" == "--dry-run" ]]; then
  DRYRUN=(--dryrun)
fi

SRC="web/public/learn"
ENDPOINT="https://${R2_ACCOUNT_ID}.r2.cloudflarestorage.com"
DEST="s3://${R2_BUCKET}/learn"

echo "1/2 Syncing immutable binaries (PDF, ZIP, JPG) to ${DEST} ..."
aws s3 sync "${SRC}" "${DEST}" \
  --endpoint-url "${ENDPOINT}" \
  --region auto \
  --exclude "*.json" \
  --exclude ".DS_Store" \
  --cache-control "public, max-age=31536000, immutable" \
  "${DRYRUN[@]}"

echo "2/2 Syncing JSON indexes (summary.json, index/*.json, index.json) to ${DEST} ..."
aws s3 sync "${SRC}" "${DEST}" \
  --endpoint-url "${ENDPOINT}" \
  --region auto \
  --exclude "*" \
  --include "*.json" \
  --content-type "application/json; charset=utf-8" \
  --cache-control "public, max-age=300, s-maxage=3600" \
  "${DRYRUN[@]}"

echo "Done! Verify: https://cdn.prepvault.online/learn/summary.json"
