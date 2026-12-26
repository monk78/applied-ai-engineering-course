SECRET = "my-secret-key-123"

token = jwt.encode({"sub": "1"}, SECRET, algorithm="HS256")
