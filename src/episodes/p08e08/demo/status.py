import httpx

answered = 0
for number in range(5):
    try:
        reply = httpx.get("http://localhost:8000/ask", params={"question": "Does a nap help?"}, timeout=1)
        answered += reply.status_code == 200
    except httpx.TimeoutException:
        print(f"question {number + 1}: no answer after 1 second")

print(f"{answered} of 5 questions were answered")
