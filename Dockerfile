# Stage 1: Build static bundle
FROM node:22-alpine AS build

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

COPY tsconfig.json vite.config.ts index.html ./
COPY public ./public
COPY scripts ./scripts
COPY src ./src

RUN npm run check:i18n && npm run build

# Stage 2: Minimal non-root unprivileged Nginx runtime
FROM nginxinc/nginx-unprivileged:alpine

# Patch OS packages to eliminate known CVEs, then return to non-root user 101
USER 0
RUN apk upgrade --no-cache
USER 101

# Copy hardened Nginx configuration
COPY --chown=101:101 nginx/nginx.conf /etc/nginx/nginx.conf

# Copy compiled static assets only (no Node, no npm, no source code)
COPY --from=build --chown=101:101 /app/dist /usr/share/nginx/html

USER 101
EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1:8080/healthz || exit 1

CMD ["nginx", "-g", "daemon off;"]
