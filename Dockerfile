# Use Node.js 18 Alpine for smaller size
FROM node:18-alpine

# Install system dependencies including yt-dlp, ffmpeg, and pandoc
RUN apk add --no-cache \
    python3 \
    py3-pip \
    ffmpeg \
    pandoc \
    curl \
    && pip3 install --no-cache-dir yt-dlp

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy source code
COPY . .

# Build the application
RUN npm run build

# Expose port
EXPOSE 3000

# Start the application
CMD ["npm", "start"]