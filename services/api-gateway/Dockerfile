
# API Gateway (REST -> gRPC)
FROM node:24-alpine

WORKDIR /app

# Copy dependency files
COPY services/api-gateway/package.json services/api-gateway/package-lock.json ./services/api-gateway/

# Install production dependencies
WORKDIR /app/services/api-gateway
RUN npm ci --omit=dev

# Preserve original project structure
WORKDIR /app
COPY services/api-gateway ./services/api-gateway
COPY protos ./services/api-gateway/protos

WORKDIR /app/services/api-gateway

ENV PORT=5000

EXPOSE 5000

CMD ["node", "index.js"]
