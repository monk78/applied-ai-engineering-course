def test_finds_a_paper(client):
    response = client.get("/papers?title=Transformer")

    assert response.status_code == 200
