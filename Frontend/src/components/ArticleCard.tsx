import { Link } from "react-router-dom";
import { Clock, ArrowRight } from "lucide-react";
import type { Article } from "@/api/articleApi";
import { Badge } from "@/components/ui/badge";

import heroAiImage from "@/assets/hero-ai.jpg";
import businessImage from "@/assets/business.jpg";
import scienceImage from "@/assets/science.jpg";
import healthImage from "@/assets/health.jpg";
import sportsImage from "@/assets/hero-ai.jpg";

const categoryImages: Record<string, string> = {
  tech: heroAiImage,
  business: businessImage,
  science: scienceImage,
  health: healthImage,
  sports: sportsImage,
};

interface ArticleCardProps {
  article: Article;
  variant?: "default" | "featured" | "compact";
}

const ArticleCard = ({ article, variant = "default" }: ArticleCardProps) => {
  const categoryId = Array.isArray(article.category)
    ? article.category[0]
    : article.category;
  const imageUrl = article.image || categoryImages[categoryId] || heroAiImage;

  // Format the category name
  const categoryLabel =
    typeof categoryId === "string"
      ? categoryId.charAt(0).toUpperCase() + categoryId.slice(1)
      : "General";

  // Calculate read time based on description length (rough estimate)
  const readTime = article.description
    ? Math.ceil(article.description.split(" ").length / 200) + " min read"
    : "3 min read";

  if (variant === "featured") {
    return (
      <Link
        to={`/article/${article.id}`}
        className="group relative block overflow-hidden rounded-xl shadow-card hover:shadow-card-hover transition-all duration-300"
      >
        <div className="aspect-[16/9] md:aspect-[21/9] overflow-hidden">
          <img
            src={imageUrl}
            alt={article.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/50 to-transparent" />
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
          <Badge
            variant="default"
            className="mb-4 bg-accent text-accent-foreground border-none"
          >
            {categoryLabel}
          </Badge>
          <h2 className="font-headline text-2xl md:text-4xl font-bold text-primary-foreground mb-3 leading-tight text-balance">
            {article.title}
          </h2>
          <p className="text-primary-foreground/80 text-sm md:text-base max-w-2xl mb-4 line-clamp-2">
            {article.description}
          </p>
          <div className="flex items-center gap-4 text-primary-foreground/70 text-sm">
            <span>{article.author || "NewsLens"}</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {readTime}
            </span>
          </div>
        </div>
      </Link>
    );
  }

  if (variant === "compact") {
    return (
      <Link
        to={`/article/${article.id}`}
        className="group flex gap-4 py-4 border-b border-border last:border-0 hover:bg-muted/50 -mx-2 px-2 rounded-lg transition-colors"
      >
        <div className="w-20 h-20 flex-shrink-0 overflow-hidden rounded-lg">
          <img
            src={imageUrl}
            alt={article.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <div className="flex-1 min-w-0">
          <Badge variant="outline" className="mb-1 text-xs">
            {categoryLabel}
          </Badge>
          <h3 className="font-headline text-base font-semibold text-foreground line-clamp-2 group-hover:text-accent transition-colors">
            {article.title}
          </h3>
          <span className="text-xs text-muted-foreground">{readTime}</span>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={`/article/${article.id}`}
      className="group block overflow-hidden rounded-xl bg-card shadow-card hover:shadow-card-hover transition-all duration-300"
    >
      <div className="aspect-[16/10] overflow-hidden">
        <img
          src={imageUrl}
          alt={article.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-5">
        <Badge variant="outline" className="mb-3">
          {categoryLabel}
        </Badge>
        <h3 className="font-headline text-lg font-semibold text-foreground mb-2 line-clamp-2 group-hover:text-accent transition-colors">
          {article.title}
        </h3>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {article.description}
        </p>
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <span>{article.author || "NewsLens"}</span>
          </div>
          <span className="flex items-center gap-1 text-muted-foreground">
            <Clock className="h-3.5 w-3.5" />
            {readTime}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default ArticleCard;
