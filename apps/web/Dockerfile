# syntax=docker/dockerfile:1

FROM node:20-alpine AS base
RUN apk add --no-cache libc6-compat \
 && npm install -g pnpm@9.12.0
WORKDIR /app

# ---- build ----
FROM base AS build
COPY package.json pnpm-workspace.yaml pnpm-lock.yaml .npmrc ./
COPY packages ./packages
COPY scripts ./scripts
COPY apps/web ./apps/web
RUN pnpm install --frozen-lockfile

ARG NEXT_PUBLIC_APP_URL=https://aerovy.ae
ARG NEXT_PUBLIC_WHATSAPP=
ARG NEXT_PUBLIC_PHONE=
ARG NEXT_PUBLIC_CONTACT_EMAIL=
ARG NEXT_PUBLIC_OFFICE_ADDRESS=
ARG NEXT_PUBLIC_TRADE_LICENCE=
ARG NEXT_PUBLIC_MAP_URL=
ARG NEXT_PUBLIC_STAT_TRAVELLERS=
ARG NEXT_PUBLIC_STAT_DESTINATIONS=
ARG NEXT_PUBLIC_STAT_YEARS=
ARG NEXT_PUBLIC_STAT_SUPPORT=
ARG NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=
ARG NEXT_PUBLIC_BING_SITE_VERIFICATION=
ARG NEXT_PUBLIC_INSTAGRAM_URL=
ENV NEXT_TELEMETRY_DISABLED=1 \
    NEXT_PUBLIC_APP_URL=${NEXT_PUBLIC_APP_URL} \
    NEXT_PUBLIC_WHATSAPP=${NEXT_PUBLIC_WHATSAPP} \
    NEXT_PUBLIC_PHONE=${NEXT_PUBLIC_PHONE} \
    NEXT_PUBLIC_CONTACT_EMAIL=${NEXT_PUBLIC_CONTACT_EMAIL} \
    NEXT_PUBLIC_OFFICE_ADDRESS=${NEXT_PUBLIC_OFFICE_ADDRESS} \
    NEXT_PUBLIC_TRADE_LICENCE=${NEXT_PUBLIC_TRADE_LICENCE} \
    NEXT_PUBLIC_MAP_URL=${NEXT_PUBLIC_MAP_URL} \
    NEXT_PUBLIC_STAT_TRAVELLERS=${NEXT_PUBLIC_STAT_TRAVELLERS} \
    NEXT_PUBLIC_STAT_DESTINATIONS=${NEXT_PUBLIC_STAT_DESTINATIONS} \
    NEXT_PUBLIC_STAT_YEARS=${NEXT_PUBLIC_STAT_YEARS} \
    NEXT_PUBLIC_STAT_SUPPORT=${NEXT_PUBLIC_STAT_SUPPORT} \
    NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=${NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION} \
    NEXT_PUBLIC_BING_SITE_VERIFICATION=${NEXT_PUBLIC_BING_SITE_VERIFICATION} \
    NEXT_PUBLIC_INSTAGRAM_URL=${NEXT_PUBLIC_INSTAGRAM_URL}
RUN pnpm --filter @aerovy/web build

# ---- production ----
FROM base AS runner
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3130 \
    HOSTNAME=0.0.0.0
WORKDIR /app

# With outputFileTracingRoot set to the monorepo root, the standalone
# server lives at apps/web/server.js inside the traced tree.
COPY --from=build --chown=node:node /app/apps/web/.next/standalone ./
COPY --from=build --chown=node:node /app/apps/web/.next/static ./apps/web/.next/static
COPY --from=build --chown=node:node /app/apps/web/public ./apps/web/public

# Persistent JSON data (enquiries, packages, deals); mount a volume here.
RUN mkdir -p /data && chown node:node /data
ENV DATA_DIR=/data
USER node
EXPOSE 3130
CMD ["node", "apps/web/server.js"]
