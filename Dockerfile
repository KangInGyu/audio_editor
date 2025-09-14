# Use Node.js 18 on Ubuntu for better package support
FROM node:18-bullseye

# Update package list and install system dependencies
RUN apt-get update && apt-get install -y \
    python3 \
    python3-pip \
    ffmpeg \
    pandoc \
    curl \
    wget \
    && rm -rf /var/lib/apt/lists/* \
    && pip3 install --no-cache-dir yt-dlp

# Set working directory
WORKDIR /app

# Set environment variables for build
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV NODE_OPTIONS="--max-old-space-size=2048"
ENV CI=true
ENV SKIP_ENV_VALIDATION=true

# Copy package files first for better caching
COPY package*.json ./

# Install dependencies with increased memory
RUN npm ci --maxsockets 1 --prefer-offline

# Copy source code
COPY . .

# Clear any existing build artifacts
RUN rm -rf .next

# Build with increased memory and verbose output
RUN NODE_OPTIONS="--max-old-space-size=2048" npm run build

# Clean up dev dependencies
RUN npm prune --production

# Expose port
EXPOSE 3000

# Start the application
CMD ["npm", "start"]