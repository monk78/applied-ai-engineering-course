from research_assistant.main import app
from solution_router import router

app.include_router(router)
