from hashlib import sha256
from time import perf_counter

from pwdlib import PasswordHash

passwords = PasswordHash.recommended()


def per_second(function, times: int) -> int:
    start = perf_counter()
    for _ in range(times):
        function(b"correct horse battery")
    return round(times / (perf_counter() - start))


print(f"SHA-256: {per_second(lambda text: sha256(text).hexdigest(), 300_000):>9,}")
print(f"Argon2:  {per_second(passwords.hash, 20):>9,}")
