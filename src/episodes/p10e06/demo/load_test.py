import random
from pathlib import Path

from locust import HttpUser, between, constant, events, task

QUESTIONS = ["How long is the best nap?", "Which library draws charts?", "What is a cluster?"]
searches: list[float] = []
refused: list[float] = []
health: list[float] = []


class Researcher(HttpUser):
    wait_time = between(20, 40)  # they read for a while, then search again

    def on_start(self) -> None:
        token = Path("jonas.txt").read_text().strip()
        self.client.headers["Authorization"] = f"Bearer {token}"

    @task
    def search(self) -> None:
        question = f"{random.choice(QUESTIONS)} {random.randint(1, 9999)}"
        response = self.client.get("/search", params={"q": question}, name="/search")
        times = searches if response.ok else refused
        times.append(response.elapsed.total_seconds())


class Doctor(HttpUser):
    fixed_count = 1  # one, who asks every second: are you still alive?
    wait_time = constant(1)

    @task
    def check(self) -> None:
        health.append(self.client.get("/health").elapsed.total_seconds())


@events.quitting.add_listener
def report(**_: object) -> None:
    for name, times in {"answered": searches, "refused": refused, "health": health}.items():
        if times:
            middle = sorted(times)[len(times) // 2]
            print(
                f"{name:9} {len(times):4}  half in {middle:5.2f} s, slowest {max(times):5.2f} s"
            )
