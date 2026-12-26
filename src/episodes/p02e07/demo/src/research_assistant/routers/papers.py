from fastapi import APIRouter, HTTPException

from research_assistant.dependencies import LibraryDep, SettingsDep
from research_assistant.schemas import NewPaper, Paper
from research_assistant.services.library import DuplicatePaper

router = APIRouter(prefix="/papers", tags=["papers"])


@router.get("", response_model=list[Paper])
def list_papers(library: LibraryDep, settings: SettingsDep):
    return library.all()[: settings.page_size]


@router.post("", response_model=Paper, status_code=201)
def add_paper(new: NewPaper, library: LibraryDep):
    try:
        return library.add(new)
    except DuplicatePaper as error:
        raise HTTPException(status_code=409, detail=f"{error} is already here")
