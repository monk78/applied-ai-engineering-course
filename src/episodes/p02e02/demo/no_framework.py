import json


async def app(scope, receive, send):
    if scope["type"] != "http":
        return
    body = json.dumps({"message": f"You asked for {scope['path']}"})
    await send(
        {
            "type": "http.response.start",
            "status": 200,
            "headers": [(b"content-type", b"application/json")],
        }
    )
    await send({"type": "http.response.body", "body": body.encode()})
