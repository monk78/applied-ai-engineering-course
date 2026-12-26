def reading_time(pages, minutes_per_page=2):
    return pages * minutes_per_page


print(reading_time(15))
print(reading_time(15, 3))
print(reading_time(15, minutes_per_page=3))
