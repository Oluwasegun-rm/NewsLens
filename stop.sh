#!/bin/bash

echo "🛑 Stopping NewsLens containers..."
echo ""

# Stop all containers
docker-compose down

echo "✅ All containers stopped."
echo ""
echo "Options:"
echo "  Restart:              ./start.sh"
echo "  Remove data:          docker-compose down -v"
echo "  View logs:            docker-compose logs -f"
echo "  Check status:         docker-compose ps"
