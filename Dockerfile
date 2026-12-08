# Stage 1: Build the React application
FROM node:20-alpine AS builder

WORKDIR /app

# Install dependencies using lockfile and .npmrc (legacy-peer-deps=true)
COPY package.json package-lock.json .npmrc ./
RUN npm ci

# Copy application source and init script required by package.json build script
COPY init ./
COPY public ./public
COPY src ./src

# Avoid failing on minor ESLint warnings in CI environments and keep memory/sourcemaps bounded
ENV CI=false \
    GENERATE_SOURCEMAP=false \
    NODE_OPTIONS="--max-old-space-size=2048"

RUN npm run build

# Stage 2: Serve static build with Nginx
FROM nginx:1.27-alpine AS production

RUN rm -f /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/build /usr/share/nginx/html

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://127.0.0.1/healthz || exit 1

CMD ["nginx", "-g", "daemon off;"]
