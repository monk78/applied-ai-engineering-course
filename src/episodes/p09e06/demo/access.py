import sys
import tomllib
from pathlib import Path


def may_use(team: str) -> bool:
    plan = tomllib.loads(Path("rollout.toml").read_text())
    for wave in plan["wave"]:
        if team in wave["teams"]:
            return True
        if wave["name"] == plan["now"]:
            return False
    return False


if __name__ == "__main__":
    for team in sys.argv[1:]:
        print(f"{team:12} {'welcome' if may_use(team) else 'soon'}")
