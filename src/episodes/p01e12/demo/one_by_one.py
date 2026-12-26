from time import perf_counter, sleep


def fetch(title):
    print("start", title)
    sleep(1)
    print("done ", title)


start = perf_counter()
for title in ["Adam", "BERT", "GPT"]:
    fetch(title)
print(f"{perf_counter() - start:.1f} s")
