
# Files Service (AWS S3 upload/download)
FROM node:24-alpine

WORKDIR /app

# Copy dependency files
COPY services/files-service/package.json services/files-service/package-lock.json ./services/files-service/

# Install production dependencies
WORKDIR /app/services/files-service
RUN npm ci --omit=dev

# Copy application source
COPY services/files-service ./

ENV PORT=5004

EXPOSE 5004

CMD ["node", "index.js"]
