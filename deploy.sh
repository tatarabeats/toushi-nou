#!/bin/bash
# Auto deploy to Cloudflare Pages
# Usage: bash deploy.sh

set -e

export CLOUDFLARE_API_TOKEN="U-QU7NSA4pY31VVw1ucnon2N9-52TgnP7urHN_E-"
export CLOUDFLARE_ACCOUNT_ID="3bfb2887e9e100779be3fca6be8936b0"

echo "🔨 Building..."
npm run build

echo "🚀 Deploying to Cloudflare Pages..."
npx wrangler pages deploy dist --project-name=kabu-quiz

echo "✅ Done! Visit https://kabu-quiz.pages.dev"
