
FROM node:20-alpine AS builder

WORKDIR /app

COPY app/package*.json ./

RUN npm ci

COPY app/ .

RUN npm prune --omit=dev


FROM node:20-alpine AS production

WORKDIR /app

COPY --from=builder /app/package*.json ./

COPY --from=builder /app/node_modules ./node_modules

COPY --from=builder /app/server.js ./server.js

EXPOSE 3000

CMD ["node", "server.js"]

