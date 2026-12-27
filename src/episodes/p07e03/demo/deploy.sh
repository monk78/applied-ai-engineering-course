#!/bin/bash
set -e
docker build --quiet --platform linux/amd64 -t assistant .
docker save assistant | gzip | ssh server docker load
scp -r compose.yaml nginx.conf web server:
ssh server docker compose --progress quiet up -d --wait
