from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from sqlalchemy import or_, and_, func, cast, String
from sqlalchemy.dialects.postgresql import array
from datetime import datetime
from database import get_db
from models import Article
from schemas import ArticleResponse, ArticleListResponse

router = APIRouter(prefix="/articles", tags=["articles"])


@router.get("", response_model=ArticleListResponse)
async def get_articles(
    skip: int = Query(0, ge=0),
    take: int = Query(10, ge=1, le=100),
    search: str = Query(None),
    category: str = Query(None),
    db: Session = Depends(get_db),
):
    """List articles with optional pagination, search, and category filtering"""
    query = db.query(Article)

    if search:
        search_term = f"%{search}%"
        query = query.filter(
            or_(
                Article.title.ilike(search_term),
                Article.description.ilike(search_term),
            )
        )

    if category:
        query = query.filter(Article.category.any(category))

    total = query.count()
    articles = query.order_by(Article.published.desc()).offset(skip).limit(take).all()

    return ArticleListResponse(
        articles=articles,
        total=total,
        skip=skip,
        take=take,
    )


@router.get("/{article_id}", response_model=ArticleResponse)
async def get_article(article_id: str, db: Session = Depends(get_db)):
    """Get a single article by ID"""
    article = db.query(Article).filter(Article.id == article_id).first()
    if not article:
        raise HTTPException(status_code=404, detail="Article not found")
    return article


@router.get("/search/query", response_model=ArticleListResponse)
async def search_articles(
    q: str = Query(..., min_length=1),
    skip: int = Query(0, ge=0),
    take: int = Query(10, ge=1, le=100),
    db: Session = Depends(get_db),
):
    """Full-text search across articles"""
    search_term = f"%{q}%"
    query = db.query(Article).filter(
        or_(
            Article.title.ilike(search_term),
            Article.description.ilike(search_term),
        )
    )

    total = query.count()
    articles = query.order_by(Article.published.desc()).offset(skip).limit(take).all()

    return ArticleListResponse(
        articles=articles,
        total=total,
        skip=skip,
        take=take,
    )


@router.get("/category/{category_name}", response_model=ArticleListResponse)
async def get_category_articles(
    category_name: str,
    skip: int = Query(0, ge=0),
    take: int = Query(10, ge=1, le=100),
    db: Session = Depends(get_db),
):
    """Get articles by category"""
    query = db.query(Article).filter(Article.category.any(category_name))

    total = query.count()
    articles = query.order_by(Article.published.desc()).offset(skip).limit(take).all()

    return ArticleListResponse(
        articles=articles,
        total=total,
        skip=skip,
        take=take,
    )
