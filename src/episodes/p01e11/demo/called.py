from time import sleep

from research_assistant.timing import timed


def save():
    sleep(0.1)


faster = timed(save())
faster()
