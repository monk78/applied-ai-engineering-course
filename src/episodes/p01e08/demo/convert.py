for text in ["15", "twelve", "12"]:
    try:
        minutes = int(text) * 2
        print(minutes, "minutes")
    except ValueError as error:
        print("Skipped:", error)
