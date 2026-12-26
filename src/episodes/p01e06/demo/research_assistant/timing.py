def reading_time(pages, minutes_per_page=2):
    """Return a rough reading time in minutes."""
    return pages * minutes_per_page


def advice(minutes):
    """Say when to read something this long."""
    if minutes > 25:
        return "Read it tonight"
    return "Read it now"
