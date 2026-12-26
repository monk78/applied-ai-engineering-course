from research_assistant.models import Paper


def test_every_chunk_is_short():
    paper = Paper("Adam", 15)
    for chunk in paper.chunks:
        assert len(chunk.split()) <= 4
