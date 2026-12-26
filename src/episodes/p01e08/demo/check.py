def reading_time(pages):
    if pages < 1:
        raise ValueError(f"A paper can't have {pages} pages")
    return pages * 2


print(reading_time(15))
print(reading_time(-3))
