FROM node:24.22.1-bookworm-slim AS node-runtime

FROM mcr.microsoft.com/playwright:v1.55.0-noble
COPY --from=node-runtime /usr/local /usr/local
RUN apt-get update \
  && apt-get purge -y nodejs \
  && rm -rf /var/lib/apt/lists/* \
  && test "$(node --version)" = "v24.22.1"
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
CMD ["npx", "playwright", "test"]
