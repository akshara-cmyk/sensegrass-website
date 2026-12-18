# syntax=docker/dockerfile:1
# Sensegrass website: the static Next.js site served by nginx, plus a small form receiver (server/api.mjs)
# that saves Book a demo / Request the deck entries in the Sensegrass database, as version 1 did.
#
#   docker build --secret id=mongodb_uri,env=MONGODB_URI -t sensegrass-website .
#   docker run --rm -p 8080:80 -e MONGODB_URI="$MONGODB_URI" sensegrass-website
#   open http://localhost:8080
#
# MONGODB_URI is the database address with its password. It is never written into the image:
#   - at build time (secret) it is used to fetch the blog posts published in the admin panel;
#   - at run time (-e) the form receiver uses it to save form entries.
# Without it the site still works, but shows only the blog posts stored in the repo and forms answer
# "temporarily unavailable".

# 1) Build the static site into /app/out
FROM node:20-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN --mount=type=secret,id=mongodb_uri npm run build

# 2) Install the form receiver's one dependency
FROM node:20-alpine AS api
WORKDIR /srv/api
COPY server/package.json ./
RUN npm install --omit=dev --no-audit --no-fund

# 3) Serve the site with nginx and run the form receiver next to it
FROM node:20-alpine
RUN apk add --no-cache nginx && mkdir -p /run/nginx && rm -f /etc/nginx/http.d/default.conf
COPY nginx.conf /etc/nginx/http.d/sensegrass.conf
COPY --from=build /app/out /usr/share/nginx/html
COPY --from=api /srv/api/node_modules /srv/api/node_modules
COPY server/api.mjs server/blogs.mjs server/package.json server/start.sh /srv/api/
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://127.0.0.1/api/health >/dev/null || exit 1
CMD ["/srv/api/start.sh"]
