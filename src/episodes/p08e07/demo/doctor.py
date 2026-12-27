import json
import os
import socket
import ssl
import urllib.request
from collections.abc import Callable
from urllib.parse import urlsplit

url = os.environ["MODEL_URL"]
model = os.environ["CHAT_MODEL"]
host = urlsplit(url).hostname or ""
port = urlsplit(url).port or 443


def name() -> str:
    return f"{host} is {socket.gethostbyname(host)}"


def door() -> str:
    socket.create_connection((host, port), timeout=5).close()
    return f"port {port} is open"


def certificate() -> str:
    with socket.create_connection((host, port), timeout=5) as plain:
        with ssl.create_default_context().wrap_socket(plain, server_hostname=host) as secure:
            return f"{secure.version()}, certificate is trusted"


def answer() -> str:
    with urllib.request.urlopen(f"{url}/models", timeout=5) as response:
        names = [item["id"] for item in json.load(response)["data"]]
    if model not in names:
        raise LookupError(f"no {model}, only {', '.join(names)}")
    return f"{model} is there"


layers: dict[str, Callable[[], str]] = {
    "name": name,
    "door": door,
    "certificate": certificate,
    "answer": answer,
}
for layer, check in layers.items():
    try:
        print(f"ok    {layer:12} {check()}")
    except Exception as error:
        print(f"FAIL  {layer:12} {error}")
        break
