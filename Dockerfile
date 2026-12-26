# Build
FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm ci || npm install
COPY . .
RUN npm run build

# Runtime (Astro SSR + built-in SQLite database)
FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production HOST=0.0.0.0 PORT=80 DATA_DIR=/app/data
COPY package.json package-lock.json* ./
RUN npm ci --omit=dev || npm install --omit=dev
COPY --from=build /app/dist ./dist
RUN mkdir -p /app/data/uploads
EXPOSE 80
CMD ["node", "./dist/server/entry.mjs"]
