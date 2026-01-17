#!/bin/bash

echo "🔧 Accessing Prisma Studio..."
docker-compose exec backend npx prisma studio
