import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ArticleCard from "@/components/ArticleCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Clock, Share2, Bookmark, Loader2 } from "lucide-react";
import { articleApi } from "@/api/articleApi";

import heroAiImage from "@/assets/hero-ai.jpg";
import businessImage from "@/assets/business.jpg";
import scienceImage from "@/assets/science.jpg";
import healthImage from "@/assets/health.jpg";
import worldImage from "@/assets/world.jpg";

const categoryImages: Record<string, string> = {
  tech: heroAiImage,
  business: businessImage,
  science: scienceImage,
  health: healthImage,
  sports: worldImage,
};

const categoryNames: Record<string, string> = {
  tech: "Technology",
  business: "Business",
  science: "Science",
  health: "Health",
  sports: "Sports",
};

const ArticlePage = () => {
  const { articleId } = useParams<{ articleId: string }>();

  const {
    data: article,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["article", articleId],
    queryFn: () => articleApi.getArticle(articleId!),
    enabled: !!articleId,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 py-20 flex justify-center items-center">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 py-20 text-center">
          <h1 className="font-headline text-4xl font-bold text-foreground mb-4">
            Article Not Found
          </h1>
          <p className="text-muted-foreground mb-8">
            The article you're looking for doesn't exist.
          </p>
          <Link to="/">
            <Button variant="hero">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const categoryId = Array.isArray(article.category)
    ? article.category[0]
    : article.category;
  const imageUrl = article.image || categoryImages[categoryId] || heroAiImage;
  const categoryLabel = categoryNames[categoryId] || "General";

  // Calculate read time
  const readTime = article.description
    ? Math.ceil(article.description.split(" ").length / 200) + " min read"
    : "3 min read";

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* Article Header */}
        <article className="container mx-auto px-4 py-8 max-w-4xl">
          <Link
            to={`/category/${categoryId}`}
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to {categoryLabel}
          </Link>

          <Badge
            variant="default"
            className="mb-4 bg-accent text-accent-foreground border-none"
          >
            {categoryLabel}
          </Badge>

          <h1 className="font-headline text-3xl md:text-5xl font-bold text-foreground mb-6 leading-tight text-balance animate-fade-in">
            {article.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-muted-foreground mb-8 pb-8 border-b border-border">
            <span className="font-medium text-foreground">
              {article.author || "NewsLens"}
            </span>
            <span>•</span>
            <span>
              {new Date(article.published).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {readTime}
            </span>
            <div className="flex-1" />
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon">
                <Share2 className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon">
                <Bookmark className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Featured Image */}
          <div className="aspect-[16/9] overflow-hidden rounded-xl mb-10 animate-fade-in">
            <img
              src={imageUrl}
              alt={article.title}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Article Summary */}
          <div className="bg-secondary/50 border-l-4 border-accent p-6 rounded-r-lg mb-10">
            <p className="text-lg text-foreground font-medium leading-relaxed">
              {article.description}
            </p>
          </div>

          {/* Article Content */}
          <div className="prose prose-lg max-w-none">
            <p className="text-muted-foreground leading-relaxed text-lg mb-6">
              {article.content || article.description}
            </p>
            <p className="text-muted-foreground leading-relaxed text-lg mb-6">
              For more information and updates on this story, check back to our
              main page where we compile the latest news from around the world.
            </p>
          </div>

          {/* Article URL */}
          <div className="mt-8 pt-8 border-t border-border">
            <p className="text-sm text-muted-foreground mb-2">Source:</p>
            <a
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline break-all"
            >
              {article.url}
            </a>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
};

export default ArticlePage;
