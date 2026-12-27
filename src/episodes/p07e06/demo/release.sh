#!/bin/bash
source .env
old=$VERSION
new=$1
up="docker compose --progress quiet up -d --no-deps --wait"

for api in api-1 api-2; do
  if VERSION=$new $up $api; then
    echo "$api runs $new"
  else
    echo "$api isn't healthy, back to $old"
    VERSION=$old $up $api
    exit 1
  fi
done
echo VERSION=$new > .env
