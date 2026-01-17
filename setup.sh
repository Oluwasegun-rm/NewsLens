#!/bin/bash

set -e

echo "🚀 Setting up NewsLens Project..."

# Check if Docker is running
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker to continue."
    exit 1
fi

# Create .env files if they don't exist
if [ ! -f "Backend/.env" ]; then
    echo "📝 Creating Backend/.env from example..."
    cp Backend/.env.example Backend/.env
    echo "⚠️  Please update Backend/.env with your News API key"
fi

if [ ! -f "Frontend/.env.local" ]; then
    echo "📝 Creating Frontend/.env.local..."
    cp Frontend/.env.example Frontend/.env.local
fi

# Build and start containers
echo "🐳 Building Docker images..."
docker-compose build

echo "✅ Setup complete! Run './start.sh' to start the application."
