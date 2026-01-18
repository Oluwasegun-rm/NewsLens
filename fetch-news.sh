#!/bin/bash

echo "📰 Fetching latest articles from News API..."
echo ""

# Check if containers are running
if ! docker-compose ps | grep -q "newslens-backend"; then
    echo "❌ Backend container is not running. Please run ./start.sh first."
    exit 1
fi

# Fetch articles
docker-compose exec -T backend curl -s -X POST http://localhost:5001/api/news/fetch | python3 -m json.tool

echo ""
echo "✅ Articles fetched successfully!"
