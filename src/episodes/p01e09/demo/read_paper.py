from research_assistant.models import Paper

adam = Paper("Adam", 15)
adam.split("Adam adapts the step size of every weight", 4)

print(adam.reading_time(), "minutes")
for chunk in adam.chunks:
    print(chunk)
