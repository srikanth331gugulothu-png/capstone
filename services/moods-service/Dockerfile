
# Moods gRPC Service
FROM node:24-alpine

WORKDIR /app

# Copy dependency files
COPY services/moods-service/package.json services/moods-service/package-lock.json ./services/moods-service/

# Install production dependencies
WORKDIR /app/services/moods-service
RUN npm ci --omit=dev

# Preserve original project structure
WORKDIR /app
COPY services/moods-service ./services/moods-service
COPY protos ./protos

WORKDIR /app/services/moods-service

ENV HOST=0.0.0.0
ENV PORT=50052

EXPOSE 50052

CMD ["node", "index.js"]
