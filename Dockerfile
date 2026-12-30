# Build static assets with the lockfile; never ship Node.js in the runtime.
FROM node:24-bookworm-slim@sha256:57701ab7c5e907b8a28c043c4ae5dad66156fc2016bc05602f07d688cf2c0202 AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN npm run build

FROM nginx:alpine@sha256:25a0ee122bb000ec1286aa01f6dd34c8e01fb1a2c730e723398c513093cdc2c8 AS runtime
# Fixed Alpine v3.24 BusyBox packages and their required musl upgrade.
# Fail rather than falling back to an unpatched version if a pin is unavailable.
RUN apk add --no-cache --upgrade \
      musl=1.2.6-r5 \
      busybox=1.37.0-r35 \
      busybox-binsh=1.37.0-r35 \
      ssl_client=1.37.0-r35 \
    && sed -i 's/^worker_processes.*/worker_processes 2;/' /etc/nginx/nginx.conf
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/out/ /usr/share/nginx/html/
RUN nginx -t
EXPOSE 80
