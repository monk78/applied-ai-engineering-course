BERT = {"title": "BERT", "year": 2018}


def test_starts_empty(client):
    assert client.get("/papers").json() == []


def test_a_new_paper_is_saved(client):
    response = client.post("/papers", json=BERT)

    assert response.status_code == 201
    assert client.get("/papers").json() == [response.json()]


def test_refuses_the_same_paper_twice(client):
    client.post("/papers", json=BERT)
    response = client.post("/papers", json=BERT)

    assert response.status_code == 409
    assert len(client.get("/papers").json()) == 1
