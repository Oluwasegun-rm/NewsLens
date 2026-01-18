from pydantic import BaseModel
from datetime import datetime
from typing import List, Optional

class ArticleBase(BaseModel):
    title: str
    description: Optional[str] = None
    url: str
    author: Optional[str] = None
    image: Optional[str] = None
    language: str = "en"
    category: List[str] = ["general"]
    published: datetime


class ArticleCreate(ArticleBase):
    pass


class ArticleUpdate(ArticleBase):
    pass


class ArticleResponse(ArticleBase):
    id: str
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class FetchLogResponse(BaseModel):
    id: str
    status: str
    item_count: int
    error: Optional[str] = None
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class ArticleListResponse(BaseModel):
    articles: List[ArticleResponse]
    total: int
    skip: int
    take: int


class FetchNewsRequest(BaseModel):
    country: Optional[str] = None
    category: Optional[str] = None
    limit: Optional[int] = 50
