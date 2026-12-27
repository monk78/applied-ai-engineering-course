from mcp.server import MCPServer
from mcp.server.mcpserver.exceptions import ToolError

from papers import PAPERS
from who import Tokens, my_teams, settings

server = MCPServer("halden-papers", token_verifier=Tokens(), auth=settings)


@server.tool()
def read_paper(name: str) -> str:
    """Read one document of Halden Biolabs in full. The name comes from a search result."""
    team, text = PAPERS.get(name, ("", ""))
    if team not in my_teams():
        raise ToolError(f"There's no document called {name}.")
    return text


if __name__ == "__main__":
    server.run("streamable-http")
