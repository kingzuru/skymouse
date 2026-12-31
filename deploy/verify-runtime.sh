#!/bin/sh
# Usage: sh deploy/verify-runtime.sh CONTAINER http://127.0.0.1:PORT
set -eu
container="$1"
origin="$2"
body="$(mktemp)"
trap 'rm -f "$body"' EXIT

docker exec "$container" nginx -t
docker exec "$container" sh -ec '
  for pkg in musl-1.2.6-r5 busybox-1.37.0-r35 busybox-binsh-1.37.0-r35 ssl_client-1.37.0-r35; do
    apk info -v | grep -Fx "$pkg"
  done
  ! command -v node
  ! command -v npm
  test ! -d /usr/share/nginx/html/node_modules
'
for route in / /about/ /solutions/ /products/ /projects/ /insights/ /contact/ /blog/ /blog/view/ /privacy/ /data-protection/ /site/terms-of-service/ /robots.txt /sitemap.xml; do
  code="$(curl --silent --show-error --location --max-time 15 --output "$body" --write-out '%{http_code}' "$origin$route")"
  printf '%s %s\n' "$code" "$route"
  test "$code" = 200
  test -s "$body"
done
code="$(curl --silent --show-error --max-time 15 --output "$body" --write-out '%{http_code}' "$origin/runtime-verification-missing/")"
printf '%s %s\n' "$code" /runtime-verification-missing/
test "$code" = 404
grep -q 'Page Not Found' "$body"

python3 "$(dirname "$0")/verify-mail-discovery.py" "$origin"
