from fastapi import APIRouter

from research_assistant.dependencies import LibraryDep, SettingsDep

router = APIRouter(prefix="/stats", tags=["stats"])


@router.get("")
def read_stats(library: LibraryDep, settings: SettingsDep):
    papers = library.all()
    return {
        "papers": len(papers),
        "recent": sum(paper["year"] >= settings.recent_since for paper in papers),
    }
