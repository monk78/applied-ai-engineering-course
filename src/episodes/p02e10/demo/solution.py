from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_prefix="ASSISTANT_")

    origins: list[str] = ["http://localhost:3000"]


app = FastAPI()
app.add_middleware(CORSMiddleware, allow_origins=Settings().origins)


@app.get("/papers")
def list_papers():
    return ["Adam", "BERT"]
