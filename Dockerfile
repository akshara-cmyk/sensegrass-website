# syntax=docker/dockerfile:1
# Sensegrass website: the static Next.js site served by nginx, plus a small form receiver (server/api.mjs)
# that saves Book a demo / Request the deck entries in the Sensegrass database, as version 1 did.
#
#   docker build -t sensegrass-website .
#   docker run --rm -p 8080:80 sensegrass-website
#   open http://localhost:8080
#
# The database is not in the container: the site connects to the existing Sensegrass database (the
# same one version 1 and the admin panel use). Its address is read the same way as in version 1:
# put a .env file in the project folder before building, with the line
#   MONGODB_URI=mongodb+srv://...        (version 1's name NEXT_PUBLIC_MONGODB_URI also works)
# The server reads it to save form entries and show blog posts; it never reaches the browser.
# Alternatives that keep the password out of the image: docker run -e MONGODB_URI=..., or
# docker build --secret id=mongodb_uri,env=MONGODB_URI.
# Without an address the site still works, but shows only the blog posts stored in the repo and
# forms answer "temporarily unavailable".

# 1) Build the static site into /app/out
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN --mount=type=secret,id=mongodb_uri npm run build
# keep the project's .env file(s), if any, for the server (the database address)
RUN mkdir -p /app/envfiles && for f in .env .env.local .env.production; do [ -f "$f" ] && cp "$f" /app/envfiles/ || true; done

# 2) Install the form receiver's one dependency
FROM node:22-alpine AS api
WORKDIR /srv/api
COPY server/package.json ./
RUN npm install --omit=dev --no-audit --no-fund

# 3) Serve the site with nginx and run the form receiver next to it
FROM node:22-alpine
RUN apk add --no-cache nginx && mkdir -p /run/nginx && rm -f /etc/nginx/http.d/default.conf
COPY nginx.conf /etc/nginx/http.d/sensegrass.conf
COPY --from=build /app/out /usr/share/nginx/html
COPY --from=api /srv/api/node_modules /srv/api/node_modules
COPY server/api.mjs server/blogs.mjs server/dburl.mjs server/package.json server/start.sh /srv/api/
COPY --from=build /app/envfiles/ /srv/api/
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://127.0.0.1/api/health >/dev/null || exit 1
CMD ["/srv/api/start.sh"]
