import { Router, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

interface PaginationQuery {
  skip?: string;
  take?: string;
  search?: string;
  category?: string;
}

// Get all articles with pagination and search
router.get('/', async (req: Request, res: Response) => {
  try {
    const { skip = '0', take = '20', search, category } = req.query as PaginationQuery;

    const skipNum = parseInt(skip) || 0;
    const takeNum = parseInt(take) || 20;

    let where: any = {};

    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } }
      ];
    }

    if (category) {
      where.category = { has: category };
    }

    const [articles, total] = await Promise.all([
      prisma.article.findMany({
        where,
        orderBy: { published: 'desc' },
        skip: skipNum,
        take: takeNum
      }),
      prisma.article.count({ where })
    ]);

    res.json({
      data: articles,
      total,
      skip: skipNum,
      take: takeNum,
      pages: Math.ceil(total / takeNum)
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch articles' });
  }
});

// Get single article
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const article = await prisma.article.findUnique({
      where: { id }
    });

    if (!article) {
      return res.status(404).json({ error: 'Article not found' });
    }

    res.json(article);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch article' });
  }
});

// Search articles
router.get('/search/query', async (req: Request, res: Response) => {
  try {
    const { q } = req.query;

    if (!q || typeof q !== 'string') {
      return res.status(400).json({ error: 'Search query required' });
    }

    const articles = await prisma.article.findMany({
      where: {
        OR: [
          { title: { contains: q, mode: 'insensitive' } },
          { description: { contains: q, mode: 'insensitive' } }
        ]
      },
      orderBy: { published: 'desc' },
      take: 20
    });

    res.json({ data: articles });
  } catch (error) {
    res.status(500).json({ error: 'Search failed' });
  }
});

// Get articles by category
router.get('/category/:category', async (req: Request, res: Response) => {
  try {
    const { category } = req.params;
    const { skip = '0', take = '20' } = req.query as PaginationQuery;

    const skipNum = parseInt(skip) || 0;
    const takeNum = parseInt(take) || 20;

    const [articles, total] = await Promise.all([
      prisma.article.findMany({
        where: {
          category: { has: category }
        },
        orderBy: { published: 'desc' },
        skip: skipNum,
        take: takeNum
      }),
      prisma.article.count({
        where: { category: { has: category } }
      })
    ]);

    res.json({
      data: articles,
      total,
      pages: Math.ceil(total / takeNum)
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch category articles' });
  }
});

export default router;
