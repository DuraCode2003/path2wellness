# Path2Wellness API Dockerfile
# Builds and runs the Node.js/Express API at pathAi/apps/api on port 5000

FROM node:18-alpine AS base

# Create base workdir
WORKDIR /usr/src/app

# Install API dependencies using its own package.json
# Copy only package files first to leverage Docker layer caching
COPY pathAi/apps/api/package*.json ./pathAi/apps/api/

# Install production dependencies (fallback to npm install if lock not present)
RUN set -eux; \
    cd pathAi/apps/api; \
    if [ -f package-lock.json ]; then npm ci --only=production; else npm install --omit=dev; fi

# Copy the rest of the repository
COPY . .

# Set env and expose port
ENV PORT=5000
EXPOSE 5000

# Set working directory to the API package
WORKDIR /usr/src/app/pathAi/apps/api

# Default start command uses the API's package.json scripts
CMD ["npm", "start"]
