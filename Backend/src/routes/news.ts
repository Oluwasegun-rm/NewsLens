import { Router, Response } from 'express';
import axios from 'axios';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

const NEWS_API_KEY = process.env.NEWS_API_KEY || '';
const NEWS_API_URL = 'https://api.mediastack.com/v1/news';

interface NewsArticle {
  id?: string;
  title: string;
  description?: string;
  url: string;
  author?: string;
  image?: string;
  language?: string;
  category?: string[];
  published: string;
}

interface NewsApiResponse {
  status: string;
  news: NewsArticle[];
}

// Fetch and store articles from News API
router.post('/fetch', async (req: any, res: Response) => {
  try {
    const response = await axios.get<NewsApiResponse>(NEWS_API_URL, {
      params: {
        access_key: NEWS_API_KEY,
        countries: 'us',
        limit: 50,
        sort: 'published_desc'
      }
    });

    if (response.data.status !== 'ok') {
      return res.status(400).json({ error: 'Failed to fetch from News API' });
    }

    const articles = response.data.news || [];
    let successCount = 0;
    let errorCount = 0;

    for (const article of articles) {
      try {
        // Map the News API response to our schema
        const category = article.category ? [article.category] : ['general'];
        
        await prisma.article.upsert({
          where: { url: article.url },
          update: {
            title: article.title,
            description: article.description,
            author: article.author,
            image: article.image,
            language: article.language,
            category,
            published: new Date(article.published)
          },
          create: {
            title: article.title,
            description: article.description,
            url: article.url,
            author: article.author,
            image: article.image,
            language: article.language,
            category,
            published: new Date(article.published)
          }
        });
        successCount++;
      } catch (error: any) {
        console.error('Error storing article:', error.message);
        errorCount++;
      }
    }

    // Log the fetch
    await prisma.fetchLog.create({
      data: {
        status: 'success',
        itemCount: successCount,
        error: errorCount > 0 ? `${errorCount} articles failed` : undefined
      }
    });

    res.json({
      message: 'Articles fetched and stored',
      successCount,
      errorCount,
      total: articles.length
    });
  } catch (error: any) {
    console.error('Fetch error:', error.message);
    
    await prisma.fetchLog.create({
      data: {
        status: 'error',
        itemCount: 0,
        error: error.message
      }
    });

    res.status(500).json({
      error: 'Failed to fetch articles from News API',
      details: error.message
    });
  }
});

// Fetch with custom parameters
router.post('/fetch/:country', async (req: any, res: Response) => {
  try {
    const { country } = req.params;
    const { category = '', limit = 50 } = req.body;

    const params: any = {
      access_key: NEWS_API_KEY,
      countries: country,
      limit: Math.min(limit, 100),
      sort: 'published_desc'
    };

    if (category) {
      params.categories = category;
    }

    const response = await axios.get<NewsApiResponse>(NEWS_API_URL, { params });

    if (response.data.status !== 'ok') {
      return res.status(400).json({ error: 'Failed to fetch from News API' });
    }

    const articles = response.data.news || [];
    let successCount = 0;

    for (const article of articles) {
      try {
        const articleCategory = article.category ? [article.category] : ['general'];
        
        await prisma.article.upsert({
          where: { url: article.url },
          update: {
            title: article.title,
            description: article.description,
            author: article.author,
            image: article.image,
            language: article.language,
            category: articleCategory,
            published: new Date(article.published)
          },
          create: {
            title: article.title,
            description: article.description,
            url: article.url,
            author: article.author,
            image: article.image,
            language: article.language,
            category: articleCategory,
            published: new Date(article.published)
          }
        });
        successCount++;
      } catch (error) {
        console.error('Error storing article:', error);
      }
    }

    res.json({
      message: 'Articles fetched and stored',
      count: successCount,
      country,
      category
    });
  } catch (error: any) {
    res.status(500).json({
      error: 'Failed to fetch articles',
      details: error.message
    });
  }
});

// Get fetch logs
router.get('/logs', async (req: any, res: Response) => {
  try {
    const logs = await prisma.fetchLog.findMany({
      orderBy: { createdAt: 'desc' },
      take: 20
    });

    res.json(logs);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch logs' });
  }
});

export default router;
