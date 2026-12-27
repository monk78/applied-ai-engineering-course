from mcp.server import MCPServer

from papers import search
from who import Tokens, my_teams, settings

server = MCPServer("halden-papers", token_verifier=Tokens(), auth=settings)


@server.tool()
def search_papers(question: str) -> list[str]:
    """Search all documents of Halden Biolabs: studies about sleep and memory, rules, holidays,
    raises and money."""
    return search(question, my_teams())


if __name__ == "__main__":
    server.run("streamable-http")
