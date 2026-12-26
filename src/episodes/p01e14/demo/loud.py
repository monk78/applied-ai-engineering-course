import logging

logging.basicConfig(format="%(levelname)s %(message)s")
paper = {"title": "Adam"}

try:
    print(paper["pages"] * 2)
except KeyError:
    logging.exception("Report failed")
