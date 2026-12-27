# Usage: bash deploy.sh VERSION
kill "$(cat server.pid 2>/dev/null)" 2>/dev/null
uv run uvicorn service:app --app-dir "releases/$1" --port 8000 > "server-$1.log" 2>&1 &
echo $! > server.pid
echo "$1" >> deployed.txt
sleep 3
echo "version $1 is running"
