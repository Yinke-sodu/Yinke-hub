#!/bin/sh
set -e
cd "$(dirname "$0")"
PORT=${PORT:-8000} node server.js
