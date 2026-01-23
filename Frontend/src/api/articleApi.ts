const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

interface PaginationParams {
  skip?: number;
  take?: number;
  search?: string;
  category?: string;
}

interface ArticlesResponse {
  articles: Article[];
  total: number;
  skip: number;
  take: number;
}

interface Article {
  id: string;
  title: string;
  description: string;
  url: string;
  author?: string;
  image?: string;
  language?: string;
  category: string[];
  published: string;
  createdAt: string;
  updatedAt: string;
}

export const articleApi = {
  // Get all articles with pagination
  async getArticles(params: PaginationParams = {}): Promise<ArticlesResponse> {
    const searchParams = new URLSearchParams();
    if (params.skip !== undefined) searchParams.append('skip', params.skip.toString());
    if (params.take !== undefined) searchParams.append('take', params.take.toString());
    if (params.search) searchParams.append('search', params.search);
    if (params.category) searchParams.append('category', params.category);

    const response = await fetch(`${API_BASE_URL}/articles?${searchParams}`);
    if (!response.ok) throw new Error('Failed to fetch articles');
    return response.json();
  },

  // Get single article
  async getArticle(id: string): Promise<Article> {
    const response = await fetch(`${API_BASE_URL}/articles/${id}`);
    if (!response.ok) throw new Error('Article not found');
    return response.json();
  },

  // Search articles
  async search(query: string): Promise<ArticlesResponse> {
    const response = await fetch(`${API_BASE_URL}/articles/search/query?q=${encodeURIComponent(query)}`);
    if (!response.ok) throw new Error('Search failed');
    return response.json();
  },

  // Get articles by category
  async getByCategory(category: string, params: Omit<PaginationParams, 'category'> = {}): Promise<ArticlesResponse> {
    const searchParams = new URLSearchParams();
    if (params.skip !== undefined) searchParams.append('skip', params.skip.toString());
    if (params.take !== undefined) searchParams.append('take', params.take.toString());

    const response = await fetch(`${API_BASE_URL}/articles/category/${category}?${searchParams}`);
    if (!response.ok) throw new Error('Failed to fetch category articles');
    return response.json();
  },

  // Fetch from News API
  async fetchFromNewsAPI(): Promise<any> {
    const response = await fetch(`${API_BASE_URL}/news/fetch`, {
      method: 'POST'
    });
    if (!response.ok) throw new Error('Failed to fetch from News API');
    return response.json();
  }
};

export type { Article, ArticlesResponse, PaginationParams };
