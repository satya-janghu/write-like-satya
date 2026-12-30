#!/usr/bin/env bash
set -uo pipefail

# Read-only audit: hard rules first, then the AI-pattern detector, then optionally the soul meter.
# Usage: scripts/audit.sh <draft-file> [social|job-application|cold-outreach|general] [--soul]
#   --soul also prints the soul-meter mirror (robot symptoms and life signals).

if [ "$#" -lt 1 ] || [ "$#" -gt 3 ]; then
  echo "usage: scripts/audit.sh <draft-file> [social|job-application|cold-outreach|general] [--soul]" >&2
  exit 2
fi

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
FILE="$1"
PROFILE="general"
SOUL=""

case "${2:-}" in
  "") ;;
  --soul) SOUL="--soul" ;;
  *) PROFILE="$2" ;;
esac
if [ "${3:-}" = "--soul" ]; then
  SOUL="--soul"
elif [ -n "${3:-}" ]; then
  echo "audit.sh: unknown option '${3}' (only --soul is supported)" >&2
  exit 2
fi

case "$PROFILE" in
  social) CONTEXT="marketing" ;;
  job-application) CONTEXT="general" ;;
  cold-outreach) CONTEXT="marketing" ;;
  general) CONTEXT="general" ;;
  *)
    echo "audit.sh: unknown scenario '$PROFILE' (use social, job-application, cold-outreach, or general)" >&2
    exit 2
    ;;
esac

echo "== hard rules ($PROFILE) =="
node "$SCRIPT_DIR/check-hard-rules.js" --file "$FILE" --profile "$PROFILE"
HARD_EXIT=$?

echo ""
echo "== AI-pattern detector (context: $CONTEXT) =="
node "$SCRIPT_DIR/detect.js" --file "$FILE" --context "$CONTEXT"
DETECT_EXIT=$?

if [ "$SOUL" = "--soul" ]; then
  echo ""
  echo "== soul meter =="
  node "$SCRIPT_DIR/soul-meter.js" --file "$FILE" --profile "$PROFILE"
fi

if [ "$HARD_EXIT" -ne 0 ]; then
  exit "$HARD_EXIT"
fi
exit "$DETECT_EXIT"
