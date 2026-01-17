#!/bin/bash

echo "📰 Fetching latest articles from News API..."
docker-compose exec -T backend curl -X POST http://localhost:5000/api/news/fetch

echo ""
echo "✅ Articles fetched!"
