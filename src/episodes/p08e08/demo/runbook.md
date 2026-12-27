# Nobody gets an answer

1. Look: `uv run status.py`
2. Tell the users, and say when they hear from us again.
3. Was there a new version today? `tail -2 deployed.txt`
   Yes: go back. `bash deploy.sh OLD_VERSION`
   No: call Priya, the server or the network may be down.
4. Look again: `uv run status.py`
5. Only now, look for the cause. The logs are in `server-*.log`.
