from where import steps, total

for step, minutes in steps.items():
    print(f"{step:27} twice as fast saves {100 * minutes / 2 / total:3.0f}%")
