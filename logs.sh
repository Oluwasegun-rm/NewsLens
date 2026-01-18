#!/bin/bash

if [ "$1" = "backend" ]; then
    echo "🔌 Backend logs:"
    docker-compose logs -f backend
elif [ "$1" = "frontend" ]; then
    echo "📱 Frontend logs:"
    docker-compose logs -f frontend
elif [ "$1" = "database" ] || [ "$1" = "db" ]; then
    echo "💾 Database logs:"
    docker-compose logs -f postgres
elif [ "$1" = "all" ]; then
    echo "📊 All logs:"
    docker-compose logs -f
else
    echo "📊 NewsLens Logs"
    echo ""
    echo "Usage: ./logs.sh [service]"
    echo ""
    echo "Services:"
    echo "  backend   - Backend API logs"
    echo "  frontend  - Frontend logs"
    echo "  database  - Database logs"
    echo "  all       - All logs (default)"
    echo ""
    echo "Showing all logs..."
    docker-compose logs -f
fi
