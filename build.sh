#!/bin/sh
set -e
npm install
npm run build
cp -r .next/static .next/standalone/.next/static 2>/dev/null || true
cp -r public .next/standalone/public 2>/dev/null || true
cp run.sh .next/standalone/run.sh
chmod +x .next/standalone/run.sh
