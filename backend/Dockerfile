# syntax=docker/dockerfile:1
# Run docker build from the repository root with ./backend as the build context.
FROM node:24-bookworm-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY tsconfig.json ./
COPY src/ ./src/
# In package.json, use "build": "tsc -p tsconfig.json".
RUN npm run build && npm run test --if-present

FROM node:24-bookworm-slim AS runtime
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force
COPY --from=build /app/dist ./dist
# Public AWS CA certificates, readable by the unprivileged process.
ADD --chmod=0444 https://truststore.pki.rds.amazonaws.com/global/global-bundle.pem /app/certs/global-bundle.pem
RUN node -e "const fs=require('node:fs');const {X509Certificate}=require('node:crypto'); new X509Certificate(fs.readFileSync('/app/certs/global-bundle.pem'))"
ARG RELEASE_ID=local
ENV NODE_ENV=production PORT=15000 RELEASE_ID=${RELEASE_ID}
USER node
EXPOSE 15000
CMD ["node", "dist/index.js"]
