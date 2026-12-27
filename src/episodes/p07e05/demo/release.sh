#!/bin/bash
set -e
sed -i '/^IMAGE=/d' .env
echo "IMAGE=$1" >> .env
docker compose pull --quiet
docker compose --progress quiet up -d --wait
