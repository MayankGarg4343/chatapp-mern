FROM node:22-alpine

WORKDIR /app

# Copy dependency specifications
COPY package*.json ./

# Install production dependencies
RUN npm ci --only=production

# Copy source code
COPY . .

# Expose API port
EXPOSE 5000

# Environment defaults
ENV NODE_ENV=production \
    PORT=5000

# Start application
CMD ["node", "server.js"]
