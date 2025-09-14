# Use Node.js 18 on Ubuntu (known working base)
FROM node:18-bullseye-slim

# Install system dependencies
RUN apt-get update && apt-get install -y \
    python3 \
    python3-pip \
    ffmpeg \
    curl \
    wget \
    && rm -rf /var/lib/apt/lists/* \
    && pip3 install --no-cache-dir yt-dlp

# Set working directory
WORKDIR /app

# Set environment variables
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

# Copy package files
COPY package*.json ./

# Install all dependencies (needed for build)
RUN npm ci --no-audit --no-fund

# Copy source code
COPY . .

# Build with memory limit
RUN NODE_OPTIONS="--max-old-space-size=1536" npm run build

# Remove dev dependencies after build
RUN npm prune --production

# Expose port
EXPOSE 3000

# Start application
CMD ["npm", "start"]