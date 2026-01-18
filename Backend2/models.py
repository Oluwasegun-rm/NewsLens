from sqlalchemy import Column, String, DateTime, Text, Integer, Index, func, UniqueConstraint
from sqlalchemy.dialects.postgresql import ARRAY
from sqlalchemy.sql import text
from datetime import datetime
import uuid
from database import Base

class Article(Base):
    __tablename__ = "articles"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    title = Column(String, nullable=False, index=True)
    description = Column(Text, nullable=True)
    url = Column(String, nullable=False, unique=True)
    author = Column(String, nullable=True)
    image = Column(String, nullable=True)
    language = Column(String, default="en")
    category = Column(ARRAY(String), default=["general"])
    published = Column(DateTime, nullable=False, index=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    __table_args__ = (
        Index("idx_articles_category", "category", postgresql_using="gin"),
        Index("idx_articles_published", "published"),
    )


class FetchLog(Base):
    __tablename__ = "fetch_logs"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    status = Column(String, default="pending")  # pending, success, error
    item_count = Column(Integer, default=0)
    error = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
