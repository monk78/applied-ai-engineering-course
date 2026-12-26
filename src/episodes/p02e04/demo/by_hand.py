def check(data):
    if not isinstance(data, dict):
        raise ValueError("expected an object")
    if "title" not in data:
        raise ValueError("title is missing")
    if not isinstance(data["title"], str):
        raise ValueError("title must be text")
    if not 1 <= len(data["title"]) <= 200:
        raise ValueError("title has the wrong length")
    # and now the same for year, pages and authors ...
