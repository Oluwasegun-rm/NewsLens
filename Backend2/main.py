from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import logging
from config import FRONTEND_URL
from database import engine, Base
from models import Article, FetchLog
from routes import articles, news

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s",
)
logger = logging.getLogger(__name__)

# Create tables
Base.metadata.create_all(bind=engine)

# Initialize FastAPI app
app = FastAPI(
    title="NewsLens API",
    description="Backend API for NewsLens news aggregation platform",
    version="1.0.0",
)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=[FRONTEND_URL, "http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(articles.router, prefix="/api")
app.include_router(news.router, prefix="/api")


@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "ok", "service": "NewsLens API"}


@app.get("/")
async def root():
    """Root endpoint"""
    return {
        "message": "NewsLens API",
        "version": "1.0.0",
        "docs": "/docs",
        "health": "/health",
    }


if __name__ == "__main__":
    import uvicorn
    from config import HOST, PORT

    logger.info(f"Starting NewsLens API on {HOST}:{PORT}")
    uvicorn.run(
        "main:app",
        host=HOST,
        port=PORT,
        reload=True,
    )
