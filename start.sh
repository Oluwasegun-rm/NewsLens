#!/bin/bash

set -e

echo "🚀 Starting NewsLens Project..."

# Check if .env files exist
if [ ! -f "Backend/.env" ]; then
    echo "❌ Backend/.env not found. Please run ./setup.sh first."
    exit 1
fi

# Start containers
echo "🐳 Starting Docker containers..."
docker-compose up -d

echo "⏳ Waiting for database to be ready..."
sleep 5

echo "🗄️  Running database migrations..."
docker-compose exec -T backend npx prisma migrate deploy || true

echo "🌱 Seeding database with sample data..."
docker-compose exec -T backend npm run seed || true

echo ""
echo "✅ NewsLens is running!"
echo ""
echo "📱 Frontend:  http://localhost:5173"
echo "🔌 Backend:   http://localhost:5000"
echo "💾 Database:  localhost:5432"
echo ""
echo "View logs with: docker-compose logs -f"
echo "Stop with: docker-compose down"
