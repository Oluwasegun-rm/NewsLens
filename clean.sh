#!/bin/bash

echo "🗑️  Cleaning up NewsLens..."

# Stop containers
echo "Stopping containers..."
docker-compose down -v

# Remove node_modules and build artifacts
echo "Removing node_modules and build files..."
rm -rf Backend/node_modules Backend/dist
rm -rf Frontend/node_modules Frontend/dist

echo "✅ Cleanup complete."
echo ""
echo "Run './setup.sh' to rebuild everything."
