
# Entries gRPC Service
FROM node:24-alpine
WORKDIR /app

# Copy dependency files
COPY services/entries-service/package.json services/entries-service/package-lock.json ./services/entries-service/

# Install production dependencies
WORKDIR /app/services/entries-service
RUN npm ci --omit=dev

# Preserve original project structure
WORKDIR /app
COPY services/entries-service ./services/entries-service
COPY protos ./protos

WORKDIR /app/services/entries-service

ENV HOST=0.0.0.0
ENV PORT=50051

EXPOSE 50051

CMD ["node", "index.js"]
