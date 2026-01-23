import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ArticleCard from "@/components/ArticleCard";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Loader2 } from "lucide-react";
import { articleApi } from "@/api/articleApi";

const categoryList = [
  { id: "tech", name: "Technology" },
  { id: "business", name: "Business" },
  { id: "science", name: "Science" },
  { id: "health", name: "Health" },
  { id: "sports", name: "Sports" },
];

const Category = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const category = categoryList.find((c) => c.id === categoryId);

  const { data, isLoading, error } = useQuery({
    queryKey: ["category", categoryId],
    queryFn: () => articleApi.getByCategory(categoryId!, { take: 20 }),
    enabled: !!categoryId,
  });

  // Get related categories (excluding current)
  const relatedCategories = categoryList.filter((c) => c.id !== categoryId);

  if (!category) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 py-20 text-center">
          <h1 className="font-headline text-4xl font-bold text-foreground mb-4">
            Category Not Found
          </h1>
          <p className="text-muted-foreground mb-8">
            The category you're looking for doesn't exist.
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

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* Category Header */}
        <section className="gradient-hero py-16">
          <div className="container mx-auto px-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-primary-foreground/70 hover:text-primary-foreground mb-6 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to all stories
            </Link>
            <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
              {category.name}
            </h1>
            <p className="text-primary-foreground/80 text-lg max-w-xl">
              Explore the latest {category.name.toLowerCase()} news, curated and
              summarized using AI.
            </p>
          </div>
        </section>

        {/* Articles Grid */}
        <section className="container mx-auto px-4 py-12">
          {isLoading && (
            <div className="flex justify-center items-center h-80">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          )}
          {error && (
            <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4 text-destructive">
              Failed to load articles. Please try again later.
            </div>
          )}
          {data && data.articles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.articles.map((article, index) => (
                <div
                  key={article.id}
                  className="animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <ArticleCard article={article} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-muted-foreground">
                No articles found in this category yet.
              </p>
            </div>
          )}
        </section>

        {/* Other Categories */}
        <section className="bg-secondary/30 py-12">
          <div className="container mx-auto px-4">
            <h2 className="font-headline text-2xl font-bold text-foreground mb-6">
              Explore Other Categories
            </h2>
            <div className="flex flex-wrap gap-3">
              {relatedCategories.map((cat) => (
                <Link key={cat.id} to={`/category/${cat.id}`}>
                  <Button variant="outline" size="lg">
                    {cat.name}
                  </Button>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Category;
