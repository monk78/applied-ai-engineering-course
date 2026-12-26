raw_author = "  VASWANI, ashish "
pages = "15"
minutes_per_page = 2

author = raw_author.strip().title()
minutes = int(pages) * minutes_per_page

print(f"{author}: {minutes} minutes")
