from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from datetime import datetime
import requests
import logging
from database import get_db
from models import Article, FetchLog
from schemas import FetchNewsRequest, FetchLogResponse
from config import NEWS_API_KEY, NEWS_API_BASE_URL

router = APIRouter(prefix="/news", tags=["news"])
logger = logging.getLogger(__name__)


@router.post("/fetch", response_model=FetchLogResponse)
async def fetch_news(db: Session = Depends(get_db)):
    """Fetch articles from News API"""
    if not NEWS_API_KEY:
        raise HTTPException(status_code=500, detail="NEWS_API_KEY not configured")

    fetch_log = FetchLog(status="pending")
    db.add(fetch_log)
    db.commit()

    try:
        params = {
            "access_key": NEWS_API_KEY,
            "limit": 100,
            "sort": "published_desc",
        }

        response = requests.get(NEWS_API_BASE_URL, params=params, timeout=10)
        response.raise_for_status()
        data = response.json()

        if not data.get("data"):
            fetch_log.status = "success"
            fetch_log.item_count = 0
            db.commit()
            return fetch_log

        count = 0
        for item in data.get("data", []):
            try:
                # Upsert article based on URL
                article = db.query(Article).filter(Article.url == item.get("url")).first()

                article_data = {
                    "title": item.get("title", ""),
                    "description": item.get("description"),
                    "url": item.get("url", ""),
                    "author": item.get("author"),
                    "image": item.get("image"),
                    "language": item.get("language", "en"),
                    "category": [item.get("category", "general")],
                    "published": datetime.fromisoformat(
                        item.get("published_at", datetime.utcnow().isoformat()).replace("Z", "+00:00")
                    ),
                }

                if article:
                    # Update existing
                    for key, value in article_data.items():
                        setattr(article, key, value)
                else:
                    # Create new
                    article = Article(**article_data)
                    db.add(article)

                count += 1
            except Exception as e:
                logger.error(f"Error processing article: {e}")
                continue

        db.commit()
        fetch_log.status = "success"
        fetch_log.item_count = count
        db.commit()
        return fetch_log

    except Exception as e:
        logger.error(f"Error fetching news: {e}")
        fetch_log.status = "error"
        fetch_log.error = str(e)
        db.commit()
        raise HTTPException(status_code=500, detail=f"Error fetching news: {str(e)}")


@router.post("/fetch/{country}", response_model=FetchLogResponse)
async def fetch_news_by_country(
    country: str,
    category: str = Query(None),
    limit: int = Query(50, ge=1, le=250),
    db: Session = Depends(get_db),
):
    """Fetch articles from News API by country"""
    if not NEWS_API_KEY:
        raise HTTPException(status_code=500, detail="NEWS_API_KEY not configured")

    fetch_log = FetchLog(status="pending")
    db.add(fetch_log)
    db.commit()

    try:
        params = {
            "access_key": NEWS_API_KEY,
            "countries": country,
            "limit": limit,
            "sort": "published_desc",
        }

        if category:
            params["categories"] = category

        response = requests.get(NEWS_API_BASE_URL, params=params, timeout=10)
        response.raise_for_status()
        data = response.json()

        if not data.get("data"):
            fetch_log.status = "success"
            fetch_log.item_count = 0
            db.commit()
            return fetch_log

        count = 0
        for item in data.get("data", []):
            try:
                # Upsert article based on URL
                article = db.query(Article).filter(Article.url == item.get("url")).first()

                article_data = {
                    "title": item.get("title", ""),
                    "description": item.get("description"),
                    "url": item.get("url", ""),
                    "author": item.get("author"),
                    "image": item.get("image"),
                    "language": item.get("language", "en"),
                    "category": [item.get("category", "general")],
                    "published": datetime.fromisoformat(
                        item.get("published_at", datetime.utcnow().isoformat()).replace("Z", "+00:00")
                    ),
                }

                if article:
                    # Update existing
                    for key, value in article_data.items():
                        setattr(article, key, value)
                else:
                    # Create new
                    article = Article(**article_data)
                    db.add(article)

                count += 1
            except Exception as e:
                logger.error(f"Error processing article: {e}")
                continue

        db.commit()
        fetch_log.status = "success"
        fetch_log.item_count = count
        db.commit()
        return fetch_log

    except Exception as e:
        logger.error(f"Error fetching news by country: {e}")
        fetch_log.status = "error"
        fetch_log.error = str(e)
        db.commit()
        raise HTTPException(status_code=500, detail=f"Error fetching news: {str(e)}")


@router.get("/logs", response_model=list[FetchLogResponse])
async def get_fetch_logs(
    skip: int = Query(0, ge=0),
    take: int = Query(10, ge=1, le=50),
    db: Session = Depends(get_db),
):
    """Get fetch history logs"""
    logs = (
        db.query(FetchLog)
        .order_by(FetchLog.created_at.desc())
        .offset(skip)
        .limit(take)
        .all()
    )
    return logs
