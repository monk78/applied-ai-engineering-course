raw_title = "  attention is ALL you need  "
year = "2017"
citations = None

title = raw_title.strip().title()
age = 2026 - int(year)

print(f"{title} ({year}), {age} years old")

if citations is None:
    print("Citations: unknown")
