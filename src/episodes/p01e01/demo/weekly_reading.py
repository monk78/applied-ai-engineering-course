word_count = 6000
words_per_minute = 200
papers_per_week = 5

minutes = word_count / words_per_minute
weekly_minutes = minutes * papers_per_week

print("Weekly reading:", weekly_minutes, "minutes")

if weekly_minutes > 120:
    print("That is more than two hours. Get help.")
