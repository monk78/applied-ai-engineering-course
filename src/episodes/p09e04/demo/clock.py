from datetime import date

from mcp.server import MCPServer

server = MCPServer("clock")


@server.tool()
def today() -> str:
    """Today's date and the day of the week."""
    return date.today().strftime("%A, %d %B %Y")


if __name__ == "__main__":
    server.run("streamable-http", port=8001)
