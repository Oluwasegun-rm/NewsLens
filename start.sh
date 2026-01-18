#!/bin/bash

set -e

echo "🚀 Starting NewsLens Project..."
echo ""

# Check if .env file exists
if [ ! -f "Backend2/.env" ]; then
    echo "❌ Backend2/.env not found. Please run ./setup.sh first."
    exit 1
fi

# Start containers
echo "🐳 Starting Docker containers..."
docker-compose up -d

echo "⏳ Waiting for services to be ready..."
sleep 10

echo ""
echo "✅ NewsLens is running!"
echo ""
echo "📱 Frontend:  http://localhost:5173"
echo "🔌 Backend:   http://localhost:5000"
echo "💾 Database:  localhost:5432"
echo ""
echo "Commands:"
echo "  View logs:    ./logs.sh"
echo "  Stop:         ./stop.sh"
echo "  Fetch news:   ./fetch-news.sh"
echo ""
echo "API Documentation: http://localhost:5000/docs"
