#!/bin/bash

echo "📊 NewsLens Logs"
echo ""
echo "Backend logs:"
docker-compose logs -f backend

# To view frontend logs, run:
# docker-compose logs -f frontend

# To view database logs, run:
# docker-compose logs -f postgres
