
# Stats gRPC Service
FROM node:24-alpine

WORKDIR /app

# Copy dependency files
COPY services/stats-service/package.json services/stats-service/package-lock.json ./services/stats-service/

# Install production dependencies
WORKDIR /app/services/stats-service
RUN npm ci --omit=dev

# Preserve original project structure
WORKDIR /app
COPY services/stats-service ./services/stats-service
COPY protos ./protos

WORKDIR /app/services/stats-service

ENV HOST=0.0.0.0
ENV PORT=50053

EXPOSE 50053

CMD ["node", "index.js"]
