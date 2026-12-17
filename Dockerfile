FROM oven/bun:1.3.14 AS deps

WORKDIR /app

COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

FROM oven/bun:1.3.14 AS builder

WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/package.json ./package.json
COPY --from=deps /app/bun.lock ./bun.lock
COPY . .

# The contract is emitted by the build's prebuild hook and only needs a valid
# connection string during the build; the runtime value is injected by Compose.
ENV NODE_ENV=production
ENV DB_URL=postgresql://vivia:vivia@db:5432/vivia

RUN bun run build

FROM oven/bun:1.3.14 AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV HOSTNAME=0.0.0.0
ENV PORT=3000

COPY --from=builder --chown=bun:bun /app/.next/standalone ./
COPY --from=builder --chown=bun:bun /app/.next/static ./.next/static

USER bun

EXPOSE 3000

CMD ["bun", "server.js"]
