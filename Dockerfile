# The site is a Nitro node-server build. `vite build` writes a self-contained
# .output/ (21 MB, its own node_modules bundled in), so the image that ships is
# a Node runtime and that directory, and nothing else.
#
#   docker build -t portfolio .
#   docker run --rm -p 3000:3000 portfolio

# ---------------------------------------------------------------- base ------
FROM node:24-alpine AS base

ENV PNPM_HOME=/pnpm
ENV PATH=$PNPM_HOME:$PATH
RUN corepack enable

WORKDIR /app

# ---------------------------------------------------------------- deps ------
# Its own layer, so a change to the source does not reinstall the world.
FROM base AS deps

COPY package.json pnpm-lock.yaml ./
RUN --mount=type=cache,id=pnpm,target=/pnpm/store \
	pnpm install --frozen-lockfile

# --------------------------------------------------------------- build ------
FROM base AS build

COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Dictionaries, markdown and the client bundle all come out of this one
# command: the intlayer plugin builds src/contents/ and the markdown plugin
# compiles content/blog/ before Rollup sees either.
RUN pnpm build

# -------------------------------------------------------------- runtime -----
FROM node:24-alpine AS runtime

ENV NODE_ENV=production
ENV PORT=3000
ENV HOST=0.0.0.0

WORKDIR /app

# node:alpine already ships an unprivileged `node` user. The server writes
# nothing, so it owns none of what it serves.
COPY --from=build --chown=node:node /app/.output ./.output

USER node
EXPOSE 3000

# Nitro answers before it has warmed anything, so the probe is a real page
# rather than a port check.
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
	CMD wget --quiet --spider --tries=1 http://127.0.0.1:3000/ || exit 1

CMD ["node", ".output/server/index.mjs"]
