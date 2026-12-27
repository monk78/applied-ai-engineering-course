from urllib.parse import parse_qsl, urljoin, urlsplit

import httpx

INTERESTING = {"client_id", "state", "code_challenge", "code"}
seen: set[tuple[str, str]] = set()


def show(address: str) -> None:
    parts = urlsplit(address)
    print(f"GET {parts.netloc}{parts.path}")
    for pair in parse_qsl(parts.query):
        if pair[0] in INTERESTING and pair not in seen:
            print(f"      {pair[0]}={pair[1][:16]}")
            seen.add(pair)


with httpx.Client() as browser:
    address = "http://localhost:8000/login"
    while True:
        show(address)
        reply = browser.get(address)
        if "password" in reply.text:
            print("      Here's a login page. Jonas types his password.")
            reply = browser.post(address, data={"login": "jonas@halden.example", "password": "nap-at-noon"})
        if not reply.is_redirect:
            print(f"      {reply.text}")
            break
        address = urljoin(address, reply.headers["location"])
