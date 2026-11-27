
# Server Main - Legacy REST API
FROM node:24-alpine

WORKDIR /app

# Copy dependency files
COPY package.json package-lock.json ./

# Install production dependencies
RUN npm ci --omit=dev

# Copy application source
COPY . .

ENV PORT=5001

EXPOSE 5001

CMD ["node", "index.js"]
