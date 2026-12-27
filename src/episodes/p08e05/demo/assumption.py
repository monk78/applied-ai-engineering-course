"""The riskiest assumption: the answers really are in these papers."""

ANSWERED_LAST_MONTH = {
    "Does a nap help the memory?": "in the 200 papers",
    "How long does caffeine work?": "in the 200 papers",
    "Does light at night delay sleep?": "in the 200 papers",
    "Which dose did we use in 2019?": "in a spreadsheet",
    "Do night shifts change the appetite?": "in the 200 papers",
    "What did the ethics board say?": "in an email",
    "Does snoring change the memory?": "in the 200 papers",
    "How many people dropped out?": "in a spreadsheet",
    "Is a short nap better than a long one?": "in the 200 papers",
    "Does noise wake people up?": "in the 200 papers",
}

found = sum(place == "in the 200 papers" for place in ANSWERED_LAST_MONTH.values())
print(f"{found} of {len(ANSWERED_LAST_MONTH)} answers are in the papers")
for question, place in ANSWERED_LAST_MONTH.items():
    if place != "in the 200 papers":
        print(f"  {place}: {question}")
