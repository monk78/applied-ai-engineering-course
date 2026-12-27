weights = [0.0213, -0.4711, 0.1832, 0.3307]
step = 1 / 16  # 4 bits: only sixteen different steps

for weight in weights:
    number = round(weight / step)
    print(f"{weight:8} is stored as {number:3}, and read as {number * step:8}")
