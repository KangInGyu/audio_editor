# Use Node.js 18 runtime only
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

# Copy pre-built files
COPY package*.json ./
COPY .next/standalone ./
COPY .next/static ./.next/static
COPY public ./public

# Install production dependencies only
RUN npm ci --only=production --no-audit --no-fund

# Expose port
EXPOSE 3000

# Start application
CMD ["node", "server.js"]