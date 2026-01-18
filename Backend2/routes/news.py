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

# Currentsapi categories (already match our categories)
SUPPORTED_CATEGORIES = ["tech", "business", "science", "health", "sports"]


def fetch_articles_by_category(category: str, db: Session, limit: int = 50) -> int:
    """Fetch articles for a specific category from currentsapi"""
    if not NEWS_API_KEY:
        raise HTTPException(status_code=500, detail="NEWS_API_KEY not configured")

    try:
        params = {
            "apikey": NEWS_API_KEY,
            "category": category,
            "limit": limit,
            "language": "en",
        }

        url = f"{NEWS_API_BASE_URL}/latest-news"
        response = requests.get(url, params=params, timeout=10)
        response.raise_for_status()
        data = response.json()

        count = 0
        for item in data.get("news", []):
            try:
                # Skip non-English articles
                if item.get("language") != "en":
                    continue

                # Upsert article based on URL
                article = db.query(Article).filter(Article.url == item.get("url")).first()

                # Currentsapi already uses our category names
                api_category = item.get("category", ["general"])[0] if item.get("category") else "general"

                # Parse currentsapi date format: "2019-08-04 14:22:08 +0000"
                published_str = item.get("published", datetime.utcnow().isoformat())
                try:
                    published = datetime.strptime(published_str, "%Y-%m-%d %H:%M:%S %z")
                except:
                    published = datetime.utcnow().replace(tzinfo=None)

                article_data = {
                    "title": item.get("title", ""),
                    "description": item.get("description"),
                    "url": item.get("url", ""),
                    "author": item.get("author"),
                    "image": item.get("image"),
                    "language": item.get("language", "en"),
                    "category": [api_category],
                    "published": published,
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
        return count

    except Exception as e:
        logger.error(f"Error fetching articles for category {category}: {e}")
        return 0


@router.post("/fetch", response_model=FetchLogResponse)
async def fetch_news(
    category: str = Query(None),
    limit: int = Query(50, ge=1, le=250),
    db: Session = Depends(get_db),
):
    """Fetch articles from News API. If category specified, fetch only that category. Otherwise fetch all supported categories."""
    if not NEWS_API_KEY:
        raise HTTPException(status_code=500, detail="NEWS_API_KEY not configured")

    fetch_log = FetchLog(status="pending")
    db.add(fetch_log)
    db.commit()

    try:
        total_count = 0
        
        if category:
            # Fetch articles for a specific category
            if category not in SUPPORTED_CATEGORIES:
                raise HTTPException(
                    status_code=400,
                    detail=f"Invalid category. Supported categories: {', '.join(SUPPORTED_CATEGORIES)}"
                )
            logger.info(f"Fetching articles for category: {category}")
            count = fetch_articles_by_category(category, db, limit=limit)
            total_count = count
            logger.info(f"Fetched {count} articles for {category}")
        else:
            # Fetch articles for all supported categories
            for cat in SUPPORTED_CATEGORIES:
                logger.info(f"Fetching articles for category: {cat}")
                count = fetch_articles_by_category(cat, db, limit=limit)
                total_count += count
                logger.info(f"Fetched {count} articles for {cat}")

        fetch_log.status = "success"
        fetch_log.item_count = total_count
        db.commit()
        logger.info(f"✅ Successfully fetched {total_count} articles from currentsapi")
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
    """Fetch articles from currentsapi by country"""
    if not NEWS_API_KEY:
        raise HTTPException(status_code=500, detail="NEWS_API_KEY not configured")

    fetch_log = FetchLog(status="pending")
    db.add(fetch_log)
    db.commit()

    try:
        params = {
            "apikey": NEWS_API_KEY,
            "country": country,
            "limit": limit,
            "language": "en",
        }

        if category:
            params["category"] = category

        url = f"{NEWS_API_BASE_URL}/latest-news"
        response = requests.get(url, params=params, timeout=10)
        response.raise_for_status()
        data = response.json()

        if not data.get("news"):
            fetch_log.status = "success"
            fetch_log.item_count = 0
            db.commit()
            return fetch_log

        count = 0
        for item in data.get("news", []):
            try:
                # Skip non-English articles
                if item.get("language") != "en":
                    continue

                # Upsert article based on URL
                article = db.query(Article).filter(Article.url == item.get("url")).first()

                # Currentsapi already uses our category names
                api_category = item.get("category", ["general"])[0] if item.get("category") else "general"

                # Parse currentsapi date format: "2019-08-04 14:22:08 +0000"
                published_str = item.get("published", datetime.utcnow().isoformat())
                try:
                    published = datetime.strptime(published_str, "%Y-%m-%d %H:%M:%S %z")
                except:
                    published = datetime.utcnow().replace(tzinfo=None)

                article_data = {
                    "title": item.get("title", ""),
                    "description": item.get("description"),
                    "url": item.get("url", ""),
                    "author": item.get("author"),
                    "image": item.get("image"),
                    "language": item.get("language", "en"),
                    "category": [api_category],
                    "published": published,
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
