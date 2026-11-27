
# Moods REST API
FROM node:24-alpine

WORKDIR /app

# Copy dependency files
COPY services/moods-api/package.json services/moods-api/package-lock.json ./services/moods-api/

# Install production dependencies
WORKDIR /app/services/moods-api
RUN npm ci --omit=dev

# Preserve original project structure
WORKDIR /app
COPY services/moods-api ./services/moods-api
COPY protos ./services/moods-api/protos

WORKDIR /app/services/moods-api

ENV PORT=5002

EXPOSE 5002

CMD ["node", "index.js"]
