docker run --rm --network none \
  -v /srv/share:/share:ro \
  -e CUSTOMER=customers/halden.toml \
  assistant:1.4
