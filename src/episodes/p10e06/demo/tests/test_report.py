from assistant.agent import only_with_source

FINDINGS = [
    {"note": "A nap helps.", "source": "nap, page 1"},
    {"note": "20 minutes are enough.", "source": "nap, page 2"},
]


def test_a_sentence_needs_a_source():
    report = only_with_source("A nap helps [1]. Everybody loves naps.", FINDINGS)
    assert report == "A nap helps [1].\n\n[1] nap, page 1"


def test_an_invented_source_does_not_count():
    report = only_with_source("A nap helps [1]. It makes you rich [7].", FINDINGS)
    assert "rich" not in report


def test_without_any_source_there_is_no_report():
    assert only_with_source("Trust me!", FINDINGS) == "I can't find that in your papers."
