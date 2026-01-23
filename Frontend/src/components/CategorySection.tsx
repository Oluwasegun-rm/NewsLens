import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { categories, getArticlesByCategory } from "@/data/articles";
import ArticleCard from "./ArticleCard";

const CategorySection = () => {
  return (
    <section className="py-16 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="space-y-12">
          {categories.slice(0, 3).map((category, index) => {
            const categoryArticles = getArticlesByCategory(category.id).slice(0, 3);
            
            return (
              <div 
                key={category.id} 
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-headline text-2xl font-bold text-foreground">
                    {category.name}
                  </h2>
                  <Link
                    to={`/category/${category.id}`}
                    className="flex items-center gap-1 text-sm font-medium text-accent hover:underline"
                  >
                    View all
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {categoryArticles.map((article) => (
                    <ArticleCard key={article.id} article={article} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
