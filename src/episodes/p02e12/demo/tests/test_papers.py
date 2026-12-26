import pytest


def test_lists_the_papers(client):
    response = client.get("/papers")

    assert response.status_code == 200
    assert response.json() == [{"id": 1, "title": "Adam", "year": 2014}]


def test_a_new_paper_is_in_the_list(client):
    response = client.post("/papers", json={"title": "BERT", "year": 2018})

    assert response.status_code == 201
    assert response.json() in client.get("/papers").json()


def test_refuses_the_same_paper_twice(client):
    response = client.post("/papers", json={"title": "adam", "year": 2014})

    assert response.status_code == 409


@pytest.mark.parametrize(
    "wrong",
    [{}, {"title": "", "year": 2018}, {"title": "BERT", "year": "soon"}],
)
def test_refuses_a_wrong_paper(client, wrong):
    response = client.post("/papers", json=wrong)

    assert response.status_code == 422
    assert len(client.get("/papers").json()) == 1
