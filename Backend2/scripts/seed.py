import os
import sys
from sqlalchemy.orm import Session
from datetime import datetime
import requests
import logging

# Add parent directory to path to import models
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from models import Article, FetchLog
from database import SessionLocal
from config import NEWS_API_KEY, NEWS_API_BASE_URL

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Sample articles data as fallback
SAMPLE_ARTICLES = [
    {
        "title": "AI Breakthroughs Continue to Shape Technology Landscape",
        "description": "Recent advances in artificial intelligence are transforming how we work and live, with new models showing remarkable capabilities.",
        "url": "https://example.com/ai-breakthrough-1",
        "author": "Tech Reporter",
        "image": "https://images.unsplash.com/photo-1677442d019cecf8978c00b135b03b98?w=800",
        "language": "en",
        "category": ["technology"],
        "published": datetime(2024, 1, 15, 10, 0, 0),
    },
    {
        "title": "Global Markets React to Economic Policy Changes",
        "description": "Stock markets around the world showed mixed reactions today following new economic policy announcements from major central banks.",
        "url": "https://example.com/markets-react-1",
        "author": "Business Analyst",
        "image": "https://images.unsplash.com/photo-1611974789855-9e51c232efba?w=800",
        "language": "en",
        "category": ["business"],
        "published": datetime(2024, 1, 14, 14, 30, 0),
    },
    {
        "title": "Medical Breakthrough: New Treatment Shows Promise",
        "description": "Researchers announce a new medical treatment that shows significant promise in clinical trials for a previously untreatable condition.",
        "url": "https://example.com/medical-breakthrough-1",
        "author": "Health Editor",
        "image": "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800",
        "language": "en",
        "category": ["health"],
        "published": datetime(2024, 1, 13, 9, 15, 0),
    },
    {
        "title": "Climate Scientists Release Latest Research Findings",
        "description": "New comprehensive study reveals important insights about climate change and its acceleration in different regions.",
        "url": "https://example.com/climate-research-1",
        "author": "Science Correspondent",
        "image": "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=800",
        "language": "en",
        "category": ["science"],
        "published": datetime(2024, 1, 12, 11, 45, 0),
    },
    {
        "title": "International Summit Addresses Global Security Concerns",
        "description": "World leaders gather for emergency summit to discuss escalating international tensions and potential solutions.",
        "url": "https://example.com/world-summit-1",
        "author": "Political Editor",
        "image": "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800",
        "language": "en",
        "category": ["world"],
        "published": datetime(2024, 1, 11, 16, 20, 0),
    },
    {
        "title": "Tech Giant Announces Major Innovation",
        "description": "A leading technology company unveils its latest innovation that could revolutionize the industry.",
        "url": "https://example.com/tech-innovation-1",
        "author": "Tech Reporter",
        "image": "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800",
        "language": "en",
        "category": ["technology"],
        "published": datetime(2024, 1, 10, 13, 30, 0),
    },
]


def fetch_from_currentsapi(db: Session):
    """Fetch articles from currentsapi by categories"""
    if not NEWS_API_KEY:
        logger.warning("⚠️  NEWS_API_KEY not configured. Skipping currentsapi fetch.")
        return 0

    # Supported categories to fetch
    categories = ["tech", "business", "science", "health", "sports"]

    try:
        total_count = 0
        logger.info("Fetching articles from currentsapi...")
        
        for category in categories:
            logger.info(f"Fetching {category} articles...")
            params = {
                "apikey": NEWS_API_KEY,
                "category": category,
                "limit": 50,
                "language": "en",
            }

            url = f"{NEWS_API_BASE_URL}/latest-news"
            response = requests.get(url, params=params, timeout=10)
            response.raise_for_status()
            data = response.json()

            if not data.get("news"):
                logger.info(f"No articles found for {category}")
                continue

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
            logger.info(f"✅ Fetched {count} {category} articles")
            total_count += count

        logger.info(f"✅ Successfully fetched {total_count} articles from currentsapi")
        return total_count

    except Exception as e:
        logger.error(f"Error fetching from currentsapi: {e}")
        return 0


def seed_database():
    """Seed the database with articles from currentsapi or sample data"""
    db = SessionLocal()
    try:
        # Try to fetch from currentsapi first
        currentsapi_count = fetch_from_currentsapi(db)

        if currentsapi_count == 0:
            # Fall back to sample articles
            logger.info("📝 Using sample articles as fallback...")
            for article_data in SAMPLE_ARTICLES:
                # Check if article already exists
                existing = db.query(Article).filter(Article.url == article_data["url"]).first()
                if not existing:
                    article = Article(**article_data)
                    db.add(article)
        db.commit()
        logger.info("✅ Database seeded successfully!")
    except Exception as e:
        logger.error(f"Error seeding database: {e}")
        db.rollback()
    finally:
        db.close()


if __name__ == "__main__":
    seed_database()
