from typing import Annotated

from authlib.integrations.starlette_client import OAuth
from fastapi import Depends, FastAPI, HTTPException, Request
from fastapi.responses import RedirectResponse
from starlette.middleware.sessions import SessionMiddleware

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key="only-for-development")

company = OAuth().register(
    "company",
    server_metadata_url="http://localhost:5556/.well-known/openid-configuration",
    client_id="assistant",
    client_secret="only-for-development",
    client_kwargs={"scope": "openid email profile", "code_challenge_method": "S256"},
)


@app.get("/login")
async def login(request: Request) -> RedirectResponse:
    return await company.authorize_redirect(request, "http://localhost:8000/callback")


@app.get("/callback")
async def callback(request: Request) -> RedirectResponse:
    token = await company.authorize_access_token(request)
    person = token["userinfo"]
    for claim in ("iss", "sub", "aud", "exp", "name", "email"):
        print(f"{claim:6} {person[claim]}", flush=True)
    request.session["user"] = {"id": person["sub"], "name": person["name"], "email": person["email"]}
    return RedirectResponse("/me")


def current_user(request: Request) -> dict[str, str]:
    if "user" not in request.session:
        raise HTTPException(401, "Please go to /login")
    return request.session["user"]


@app.get("/me")
def me(user: Annotated[dict[str, str], Depends(current_user)]) -> str:
    return f"Hello, {user['name']}"
