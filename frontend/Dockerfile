# Stage 1: Build the Vite/React app
FROM node:20-alpine AS builder

WORKDIR /app

# Pass backend URL at build time
ARG VITE_API_URL
ENV VITE_API_URL=$VITE_API_URL

# Install dependencies
COPY package*.json ./
RUN npm install

# Copy the rest of the code and build
COPY . .
RUN npm run build

# Stage 2: Serve using Caddy
FROM caddy:alpine

# Copy built frontend from builder stage
COPY --from=builder /app/dist /srv

# Copy custom Caddyfile for SPA routing
COPY caddy.config /etc/caddy/Caddyfile
