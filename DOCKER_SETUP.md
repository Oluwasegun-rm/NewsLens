# Docker Setup for NewsLens

## Current Configuration

### Services

The `docker-compose.yml` now contains 3 services:

#### 1. PostgreSQL Database
- **Image:** postgres:16-alpine
- **Container Name:** newslens-postgres
- **Port:** 5432
- **Username:** newslens
- **Password:** password
- **Database:** newslens
- **Volume:** postgres_data (persistent)

#### 2. Backend (FastAPI)
- **Build Context:** ./Backend2
- **Container Name:** newslens-backend
- **Framework:** FastAPI (Python 3.11)
- **Port:** 5000
- **Startup Command:** `python scripts/seed.py && uvicorn main:app --host 0.0.0.0 --port 5000`
- **Depends On:** postgres (healthy)
- **Environment Variables:**
  - `DATABASE_URL`: PostgreSQL connection string
  - `NEWS_API_KEY`: Your mediastack API key
  - `PORT`: 5000
  - `HOST`: 0.0.0.0
  - `DEBUG`: false
  - `FRONTEND_URL`: http://localhost:5173

#### 3. Frontend (React)
- **Build Context:** ./Frontend
- **Container Name:** newslens-frontend
- **Framework:** React 18 with Vite
- **Port:** 5173
- **Depends On:** backend
- **Environment Variables:**
  - `VITE_API_URL`: http://backend:5000/api

### Network

- **Type:** bridge
- **Name:** newslens-network
- **Purpose:** Allows services to communicate by name

### Volumes

- **postgres_data:** Persistent storage for PostgreSQL data

## Backend2 Changes from Express

The old Express backend (Backend/) has been **removed** from docker-compose.yml.

### Previous (Express)
- Language: Node.js/TypeScript
- Framework: Express
- Migration: Prisma ORM
- Port: 5000
- Command: `npx prisma migrate deploy && npm start`

### Current (FastAPI)
- Language: Python
- Framework: FastAPI
- Migration: SQLAlchemy with raw SQL
- Port: 5000
- Command: `python scripts/seed.py && uvicorn main:app --host 0.0.0.0 --port 5000`

## Dockerfile for Backend2

```dockerfile
FROM python:3.11-slim

WORKDIR /app

# Install system dependencies
RUN apt-get update && apt-get install -y \
  gcc \
  postgresql-client \
  && rm -rf /var/lib/apt/lists/*

# Copy and install requirements
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy application
COPY . .

# Expose port
EXPOSE 5000

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
  CMD python -c "import requests; requests.get('http://localhost:5000/health')"

# Start app
CMD ["python", "-m", "uvicorn", "main:app", "--host", "0.0.0.0", "--port", "5000"]
```

### Key Features

1. **Multi-stage considerations:** Not used (single stage sufficient for Python app)
2. **Minimal base image:** python:3.11-slim (reduces size)
3. **System dependencies:** gcc and postgresql-client for database connectivity
4. **Cache optimization:** Requirements installed before copying source
5. **Health check:** Verifies API is responding
6. **Expose:** Port 5000 for API access

## Migrations

Database migrations are stored in:
```
Backend2/migrations/001_init.sql
```

This file contains:
- Create tables (articles, fetch_logs)
- Create indexes (title, published, category GIN, created_at)
- Unique constraints (URL in articles)

### Auto-execution

The migration is automatically applied when the database container initializes because:

1. The seed script checks database state
2. The models are created when the app starts
3. SQLAlchemy's `Base.metadata.create_all()` in main.py creates missing tables

## Data Persistence

The `postgres_data` volume ensures:
- Data survives container restarts
- Data persists until `docker-compose down -v` is run
- Each environment has its own data directory

To clear data:
```bash
docker-compose down -v
```

## Environment Variables

### Backend2/.env

Required for Backend2 to function:
- `DATABASE_URL`: PostgreSQL connection string
- `NEWS_API_KEY`: Your mediastack.com API key (free tier available)
- `PORT`: Port to run on (default: 5000)
- `HOST`: Host to bind to (default: 0.0.0.0)
- `DEBUG`: Enable debug mode (default: false)
- `FRONTEND_URL`: Frontend URL for CORS (default: http://localhost:5173)

### Frontend/.env.local

Required for Frontend to connect to backend:
- `VITE_API_URL`: Backend API URL

## Network Communication

Services communicate via service names:
- Backend → Database: `postgresql://newslens:password@postgres:5432/newslens`
- Frontend → Backend: `http://backend:5000/api`

Docker's internal DNS resolves service names to container IPs.

## Startup Sequence

When `./start.sh` is run:

1. `docker-compose up -d postgres backend frontend` starts all services
2. postgres initializes and becomes healthy
3. backend waits for postgres health check
4. backend starts, runs seed.py, then starts uvicorn
5. frontend starts after backend is ready
6. All services connected on newslens-network

## Commands

### Build
```bash
docker-compose build
```

### Start
```bash
docker-compose up -d
```

### Stop
```bash
docker-compose down
```

### Clean Data
```bash
docker-compose down -v
```

### View Logs
```bash
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f postgres
```

### Execute Commands
```bash
# Run seed again
docker-compose exec backend python scripts/seed.py

# Access database
docker-compose exec postgres psql -U newslens -d newslens
```

## Troubleshooting

### Container won't start

Check logs:
```bash
docker-compose logs backend
```

### Port in use

Kill process:
```bash
lsof -ti:5000 | xargs kill -9
lsof -ti:5173 | xargs kill -9
```

Or stop containers:
```bash
docker-compose down
```

### Database connection failed

Verify postgres is healthy:
```bash
docker-compose ps postgres
```

View postgres logs:
```bash
docker-compose logs postgres
```

### Rebuild without cache

```bash
docker-compose build --no-cache
```

## Production Considerations

For production deployment:

1. Use environment-specific .env files
2. Don't mount source code volumes (build into image instead)
3. Use dedicated database server (not container)
4. Enable HTTPS/SSL
5. Set DEBUG=false
6. Use strong database password
7. Implement database backups
8. Use container orchestration (Kubernetes, Docker Swarm)
9. Implement health checks in deployment
10. Use proper logging and monitoring

See SETUP.md for detailed production guidelines.
