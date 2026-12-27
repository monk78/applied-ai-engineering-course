def is_right(path: list[str], needed: set[str], forbidden: set[str] = frozenset()) -> bool:
    used = set(path)
    return needed <= used and not forbidden & used


print(is_right(["search_papers", "search_papers"], needed={"search_papers"}))
print(is_right(["search_papers", "delete_paper"], {"search_papers"}, {"delete_paper"}))
