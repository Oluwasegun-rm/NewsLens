export interface Article {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  imageUrl: string;
  featured?: boolean;
}

export const categories = [
  { id: "technology", name: "Technology", color: "hsl(220 60% 20%)" },
  { id: "business", name: "Business", color: "hsl(150 60% 35%)" },
  { id: "science", name: "Science", color: "hsl(270 60% 50%)" },
  { id: "health", name: "Health", color: "hsl(0 70% 55%)" },
  { id: "world", name: "World", color: "hsl(200 70% 45%)" },
];

export const articles: Article[] = [
  {
    id: "1",
    title: "AI Revolution: How Machine Learning is Transforming Content Discovery",
    summary: "Natural language processing techniques are reshaping how we consume and organize information online, making content discovery more intuitive than ever.",
    content: "The landscape of digital content consumption is undergoing a profound transformation...",
    category: "technology",
    author: "Sarah Chen",
    date: "2026-01-17",
    readTime: "5 min read",
    imageUrl: "/placeholder.svg",
    featured: true,
  },
  {
    id: "2",
    title: "Global Markets React to New Economic Policies",
    summary: "Stock markets worldwide showed mixed reactions as central banks announced coordinated efforts to stabilize currency fluctuations.",
    content: "Financial markets experienced significant volatility today...",
    category: "business",
    author: "Michael Torres",
    date: "2026-01-16",
    readTime: "4 min read",
    imageUrl: "/placeholder.svg",
  },
  {
    id: "3",
    title: "Breakthrough in Quantum Computing Achieves New Milestone",
    summary: "Researchers demonstrate quantum supremacy in practical applications, opening doors for cryptography and drug discovery.",
    content: "A team of international scientists has achieved a remarkable breakthrough...",
    category: "science",
    author: "Dr. Elena Vasquez",
    date: "2026-01-16",
    readTime: "6 min read",
    imageUrl: "/placeholder.svg",
  },
  {
    id: "4",
    title: "New Study Reveals Benefits of Mediterranean Diet",
    summary: "Long-term research confirms significant cardiovascular benefits from traditional Mediterranean eating patterns.",
    content: "A comprehensive 20-year study published in a leading medical journal...",
    category: "health",
    author: "Dr. James Wilson",
    date: "2026-01-15",
    readTime: "3 min read",
    imageUrl: "/placeholder.svg",
  },
  {
    id: "5",
    title: "Climate Summit Reaches Historic Agreement",
    summary: "World leaders commit to ambitious carbon reduction targets in landmark environmental accord.",
    content: "In a historic moment for global environmental policy...",
    category: "world",
    author: "Amanda Foster",
    date: "2026-01-15",
    readTime: "7 min read",
    imageUrl: "/placeholder.svg",
  },
  {
    id: "6",
    title: "Tech Giants Unveil Next-Generation Devices",
    summary: "Annual consumer electronics showcase features revolutionary wearables and smart home innovations.",
    content: "The world's largest technology companies gathered this week...",
    category: "technology",
    author: "Ryan Park",
    date: "2026-01-14",
    readTime: "5 min read",
    imageUrl: "/placeholder.svg",
  },
  {
    id: "7",
    title: "Startup Ecosystem Thrives Despite Economic Headwinds",
    summary: "Venture capital investments reach new heights as innovative startups attract global attention.",
    content: "Despite broader economic uncertainty, the startup ecosystem continues...",
    category: "business",
    author: "Lisa Chang",
    date: "2026-01-14",
    readTime: "4 min read",
    imageUrl: "/placeholder.svg",
  },
  {
    id: "8",
    title: "Mars Mission Sends Back Unprecedented Data",
    summary: "Latest rover findings suggest ancient water systems more extensive than previously thought.",
    content: "NASA's latest Mars rover has transmitted remarkable new data...",
    category: "science",
    author: "Prof. David Kim",
    date: "2026-01-13",
    readTime: "6 min read",
    imageUrl: "/placeholder.svg",
  },
];

export const getArticlesByCategory = (category: string): Article[] => {
  return articles.filter((article) => article.category === category);
};

export const getFeaturedArticle = (): Article | undefined => {
  return articles.find((article) => article.featured);
};

export const getArticleById = (id: string): Article | undefined => {
  return articles.find((article) => article.id === id);
};
