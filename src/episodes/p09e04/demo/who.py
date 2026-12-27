from mcp.server.auth.middleware.auth_context import get_access_token
from mcp.server.auth.provider import AccessToken
from mcp.server.auth.settings import AuthSettings

# in real life: check the token of the login system, as in episode one
PEOPLE = {
    "token-of-jonas": ("Jonas", ["everybody", "sleep-lab"]),
    "token-of-maria": ("Maria", ["everybody", "sleep-lab", "management"]),
}

HERE = "http://localhost:8000/mcp"
settings = AuthSettings(
    issuer_url="http://localhost:5556", resource_server_url=HERE, validate_token_resource=True
)


class Tokens:
    async def verify_token(self, token: str) -> AccessToken | None:
        if token not in PEOPLE:
            return None
        name, teams = PEOPLE[token]
        return AccessToken(token=token, client_id=name, scopes=teams, resource=HERE)


def my_teams() -> list[str]:
    token = get_access_token()
    return token.scopes if token else []
