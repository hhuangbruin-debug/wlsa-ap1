#!/bin/zsh
set -eu
export PATH="$HOME/.local/bin:/usr/local/bin:/opt/homebrew/bin:$PATH"
cd "$(dirname "$0")"
if [[ ! -d node_modules/@vercel/blob ]]; then
  npm ci --ignore-scripts --no-audit --no-fund
fi
vercel env run --scope ujones582-3895 --project wlsa-ap1 -e preview -- node export.cjs
