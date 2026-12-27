# What we know from Halden, and from our own measurements
people = 80
research_per_day = 4
papers = 12_000
chunks_per_paper = 60
model_seconds = 40  # for one research, on Halden's graphics card

# The busy hour: a third of all work happens between 9 and 10
busy_hour = people * research_per_day / 3
model_load = busy_hour * model_seconds / 3600

# One chunk: 768 numbers with 4 bytes each, and about 900 bytes of text
chunks = papers * chunks_per_paper
gigabytes = chunks * (768 * 4 + 900) / 1e9

print(f"busy hour    {busy_hour:.0f} research tasks")
print(f"the model    works {model_load:.1f} hours in this hour")
print(f"chunks       {chunks:,}")
print(f"database     {gigabytes:.1f} GB")
