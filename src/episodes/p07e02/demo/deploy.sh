#!/bin/bash
set -e
docker build --quiet --platform linux/amd64 -t assistant .
docker save assistant | gzip | ssh server docker load
scp compose.yaml server:
ssh server docker compose --progress quiet up -d --wait
