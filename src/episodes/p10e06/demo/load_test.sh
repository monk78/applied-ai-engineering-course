#!/bin/bash
# How many people? How many of them arrive in one second?
uv run locust -f load_test.py --headless --host http://localhost:8000 \
  --users $1 --spawn-rate $2 --run-time 15s --stop-timeout 15 2>/dev/null | grep "half in"
