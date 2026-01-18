#!/bin/bash

# Simple runner script for common tasks

case "$1" in
  "dev")
    echo "🚀 Starting development environment..."
    ./start.sh
    ;;
  "prod")
    echo "🚀 Starting production environment..."
    export NODE_ENV=production
    ./start.sh
    ;;
  "down")
    echo "🛑 Stopping containers..."
    ./stop.sh
    ;;
  "restart")
    echo "🔄 Restarting containers..."
    ./stop.sh
    sleep 2
    ./start.sh
    ;;
  "clean")
    echo "🧹 Cleaning up..."
    ./clean.sh
    ;;
  "rebuild")
    echo "🏗️  Rebuilding images..."
    docker-compose down
    docker-compose build --no-cache
    ./start.sh
    ;;
  "logs")
    echo "📋 Showing logs..."
    ./logs.sh
    ;;
  "fetch")
    echo "📥 Fetching news..."
    ./fetch-news.sh
    ;;
  *)
    echo "Usage: ./run.sh [command]"
    echo ""
    echo "Commands:"
    echo "  dev       - Start development environment"
    echo "  prod      - Start production environment"
    echo "  down      - Stop containers"
    echo "  restart   - Restart containers"
    echo "  clean     - Clean everything"
    echo "  rebuild   - Rebuild Docker images"
    echo "  logs      - Show container logs"
    echo "  fetch     - Fetch news from API"
    echo ""
    echo "Or use individual scripts:"
    echo "  ./setup.sh       - Initial setup"
    echo "  ./start.sh       - Start app"
    echo "  ./stop.sh        - Stop app"
    echo "  ./clean.sh       - Clean all"
    echo "  ./logs.sh        - View logs"
    echo "  ./fetch-news.sh  - Fetch articles"
    exit 1
    ;;
esac
