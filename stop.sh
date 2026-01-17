#!/bin/bash

echo "🛑 Stopping NewsLens containers..."
docker-compose down

echo "✅ Containers stopped."
echo ""
echo "To remove all data (including database), run:"
echo "docker-compose down -v"
