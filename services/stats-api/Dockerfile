
# Stats REST API
FROM node:24-alpine

WORKDIR /app

# Copy dependency files
COPY services/stats-api/package.json services/stats-api/package-lock.json ./services/stats-api/

# Install production dependencies
WORKDIR /app/services/stats-api
RUN npm ci --omit=dev

# Preserve original project structure
WORKDIR /app
COPY services/stats-api ./services/stats-api
COPY protos ./services/stats-api/protos

WORKDIR /app/services/stats-api

ENV PORT=5003

EXPOSE 5003

CMD ["node", "index.js"]
