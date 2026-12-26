import pytest


@pytest.mark.parametrize(("title", "status"), [("   ", 422), (" Adam ", 409)])
def test_spaces_make_no_difference(client, title, status):
    response = client.post("/papers", json={"title": title, "year": 2014})

    assert response.status_code == status
