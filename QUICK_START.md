# NewsLens FastAPI - Quick Start Guide

## Prerequisites

- Docker and Docker Compose installed
- Free API key from [mediastack.com](https://mediastack.com)

## Setup (First Time)

```bash
cd "NewsLens Project"
./setup.sh
```

This will:
1. Check Docker installation
2. Create `Backend2/.env` from template
3. Create `Frontend/.env.local`
4. Build Docker images

## Configuration

Edit `Backend2/.env` and add your mediastack API key:

```bash
nano Backend2/.env
# or
vim Backend2/.env
```

Set `NEWS_API_KEY` to your API key from https://mediastack.com

## Running the App

### Start
```bash
./start.sh
```

### Stop
```bash
./stop.sh
```

### Restart
```bash
./run.sh restart
```

### View Logs
```bash
./logs.sh              # All logs
./logs.sh backend      # Backend only
./logs.sh frontend     # Frontend only
./logs.sh database     # Database only
```

## Access

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:5000
- **API Docs:** http://localhost:5000/docs (Swagger UI)
- **Database:** localhost:5432

## Common Tasks

### Fetch News Articles
```bash
./fetch-news.sh
```

### Clean Everything
```bash
./clean.sh
```

### Rebuild Images
```bash
./run.sh rebuild
```

### Run Production
```bash
./run.sh prod
```

## Using `run.sh` Helper

```bash
./run.sh dev       # Start development
./run.sh prod      # Start production
./run.sh restart   # Restart containers
./run.sh rebuild   # Rebuild images
./run.sh logs      # Show logs
./run.sh fetch     # Fetch news
./run.sh clean     # Clean everything
./run.sh down      # Stop containers
```

## Docker Compose

The app uses Backend2 (FastAPI) with:
- **Service Name:** backend
- **Framework:** FastAPI (Python)
- **ORM:** SQLAlchemy
- **Database:** PostgreSQL 16
- **Port:** 5000

## Directory Structure

```
NewsLens Project/
├── Backend2/              # FastAPI backend
│   ├── main.py           # FastAPI app
│   ├── config.py         # Configuration
│   ├── models.py         # SQLAlchemy models
│   ├── schemas.py        # Pydantic schemas
│   ├── database.py       # Database setup
│   ├── requirements.txt   # Python dependencies
│   ├── Dockerfile        # Container config
│   ├── migrations/       # SQL migrations
│   ├── routes/           # API endpoints
│   │   ├── articles.py   # Article endpoints
│   │   └── news.py       # News API integration
│   └── scripts/          # Utility scripts
│       └── seed.py       # Database seeding
├── Frontend/             # React frontend
├── docker-compose.yml    # Services orchestration
├── setup.sh             # Initial setup
├── start.sh             # Start app
├── stop.sh              # Stop app
├── run.sh               # Helper runner
├── logs.sh              # View logs
├── fetch-news.sh        # Fetch articles
├── clean.sh             # Clean all
└── README.md            # Full documentation
```

## Troubleshooting

### Docker daemon not running
```bash
# Start Docker Desktop (macOS/Windows) or Docker service (Linux)
open -a Docker  # macOS
```

### Port already in use
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Kill process on port 5173
lsof -ti:5173 | xargs kill -9

# Or use docker-compose down -v to clean up
```

### Database connection failed
```bash
# Check if postgres container is running
docker-compose ps postgres

# View postgres logs
./logs.sh database

# Restart everything
./clean.sh
./setup.sh
./start.sh
```

### API key not working
1. Check Backend2/.env has the correct key
2. Get a free key from https://mediastack.com
3. Restart containers: `./run.sh restart`

## Features

✅ FastAPI backend with automatic API docs
✅ SQLAlchemy ORM with migrations
✅ mediastack news API integration
✅ Full-text search support
✅ Category filtering
✅ React frontend with TypeScript
✅ Docker containerization
✅ Easy deployment scripts

## API Endpoints

### Articles
- `GET /api/articles` - List all articles
- `GET /api/articles/:id` - Get single article
- `GET /api/articles/search/query?q=term` - Search articles
- `GET /api/articles/category/:category` - Filter by category

### News API
- `POST /api/news/fetch` - Fetch from mediastack
- `POST /api/news/fetch/:country` - Fetch by country
- `GET /api/news/logs` - View fetch history

### Health
- `GET /health` - Health check
- `GET /` - API info

See full docs at http://localhost:5000/docs after starting
