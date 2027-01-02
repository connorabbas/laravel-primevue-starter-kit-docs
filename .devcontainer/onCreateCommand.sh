#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "${BASH_SOURCE[0]}")/.."

echo '==> Toolchain check'
node --version
npm --version

echo '==> Project dependencies'
npm ci
