# The site on Node 24: Astro needs Node >= 22.23.4 (package.json "engines").
# The packages live in the image (and in the compose file's node_modules volume), never the host's: sharp is built per system.
FROM node:24-bookworm-slim
WORKDIR /site
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
EXPOSE 4321
CMD ["npm", "run", "build"]
