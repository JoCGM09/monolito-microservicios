#!/bin/sh
#   Use this script to test if a given TCP host/port are available

# The MIT License (MIT)
# https://github.com/vishnubob/wait-for-it

set -e

HOST="$1"
PORT="${2:-80}"
shift 2

while ! nc -z $(echo $HOST | cut -d: -f1) $(echo $HOST | cut -d: -f2); do
  echo "Waiting for $HOST..."
  sleep 1
done

exec "$@"
