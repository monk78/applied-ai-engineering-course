def gigabytes(billion_parameters: float, bits: int) -> float:
    return billion_parameters * bits / 8


print("parameters  16 bits   8 bits   4 bits")
for size in (1.7, 4, 8, 70):
    row = [f"{gigabytes(size, bits):6.1f} GB" for bits in (16, 8, 4)]
    print(f"{size:9}B", *row)
