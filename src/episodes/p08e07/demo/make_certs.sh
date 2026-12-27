# The invented company signs its own certificates, as many companies do.
mkdir -p certs && cd certs
openssl req -x509 -newkey rsa:2048 -nodes -days 365 -subj "/CN=Halden Biolabs CA" \
  -addext keyUsage=critical,keyCertSign,cRLSign \
  -keyout ca.key -out halden-ca.crt
openssl req -newkey rsa:2048 -nodes -subj "/CN=models.halden.internal" \
  -keyout server.key -out server.csr
echo "subjectAltName=DNS:models.halden.internal" > san.txt
openssl x509 -req -in server.csr -CA halden-ca.crt -CAkey ca.key -days 365 -extfile san.txt -out server.crt
