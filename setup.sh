#!/bin/bash

set -e

echo "🚀 Setting up NewsLens Project..."
echo ""

# Check if Docker is running
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker to continue."
    exit 1
fi

# Check if Docker daemon is running
if ! docker ps &> /dev/null; then
    echo "❌ Docker daemon is not running. Please start Docker."
    exit 1
fi

echo "✅ Docker is ready"
echo ""

# Set up FastAPI backend
echo "Setting up FastAPI backend (Backend2)..."
if [ ! -f "Backend2/.env" ]; then
    echo "📝 Creating Backend2/.env from example..."
    cp Backend2/.env.example Backend2/.env
    echo "⚠️  Please update Backend2/.env with your News API key from https://mediastack.com"
else
    echo "✅ Backend2/.env already exists"
fi

# Set up Frontend
if [ ! -f "Frontend/.env.local" ]; then
    echo "📝 Creating Frontend/.env.local..."
    cp Frontend/.env.example Frontend/.env.local
    echo "✅ Frontend/.env.local created"
else
    echo "✅ Frontend/.env.local already exists"
fi

echo ""
echo "🐳 Building Docker images..."
docker-compose build

echo ""
echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Edit Backend2/.env with your News API key:"
echo "   - Get a free API key from https://mediastack.com"
echo "   - Edit Backend2/.env and set NEWS_API_KEY"
echo "2. Run: ./start.sh"
echo "3. Visit: http://localhost:5173"
