from research_assistant.dependencies import get_library
from research_assistant.schemas import NewPaper

library = get_library()
library.add(NewPaper(title="LoRA", year=2021))
print(len(library.all()), "papers")
