#!/bin/sh
# Starts the form receiver and nginx in one container. If either stops, the container stops.
set -e
node /srv/api/api.mjs &
API=$!
nginx -g 'daemon off;' &
WEB=$!
trap 'kill $API $WEB 2>/dev/null' TERM INT
while kill -0 $API 2>/dev/null && kill -0 $WEB 2>/dev/null; do sleep 2; done
kill $API $WEB 2>/dev/null || true
exit 1
