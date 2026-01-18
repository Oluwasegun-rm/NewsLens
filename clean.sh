#!/bin/bash

set -e

echo "🗑️  Cleaning up NewsLens..."
echo ""

# Stop containers and remove volumes
echo "Stopping containers and removing volumes..."
docker-compose down -v

# Remove Python cache
echo "Removing Python cache..."
rm -rf Backend2/__pycache__ Backend2/.pytest_cache
find Backend2 -type d -name "__pycache__" -exec rm -rf {} + 2>/dev/null || true

# Remove node_modules and build artifacts
echo "Removing Node.js artifacts..."
rm -rf Frontend/node_modules Frontend/dist

echo ""
echo "✅ Cleanup complete!"
