# Sensegrass website: a static Next.js site served by nginx.
#
#   docker build -t sensegrass-website .
#   docker run --rm -p 8080:80 sensegrass-website
#   open http://localhost:8080
#
# No environment variables or .env file are needed.

# 1) Build the static site into /app/out
FROM node:20-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN npm run build

# 2) Serve it with nginx
FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/out /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://127.0.0.1/ >/dev/null || exit 1
