import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ArticleCard from "@/components/ArticleCard";
import FeaturesSection from "@/components/FeaturesSection";
import CategorySection from "@/components/CategorySection";
import { Button } from "@/components/ui/button";
import { ArrowRight, Loader2, X } from "lucide-react";
import { Link } from "react-router-dom";
import { articleApi, type Article } from "@/api/articleApi";

const Index = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [featuredArticle, setFeaturedArticle] = useState<Article | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = searchParams.get("search") || "";

  const { data, isLoading, error } = useQuery({
    queryKey: ["articles", searchQuery],
    queryFn: () =>
      searchQuery
        ? articleApi.getArticles({ search: searchQuery, take: 50 })
        : articleApi.getArticles({ take: 20 }),
  });

  useEffect(() => {
    if (data?.articles && data.articles.length > 0) {
      setArticles(data.articles);
      // Set the first article as featured
      setFeaturedArticle(data.articles[0]);
    } else {
      setArticles([]);
      setFeaturedArticle(null);
    }
  }, [data]);

  const latestArticles = articles.slice(1, 7);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* Search Results Header */}
        {searchQuery && (
          <section className="bg-secondary/50 border-b border-border py-6">
            <div className="container mx-auto px-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-2">
                    Search Results
                  </h2>
                  <p className="text-muted-foreground">
                    Found {data?.total || 0} articles for "{searchQuery}"
                  </p>
                </div>
                <button
                  onClick={() => setSearchParams({})}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                  Clear search
                </button>
              </div>
            </div>
          </section>
        )}

        {/* Hero Section */}
        <section className="container mx-auto px-4 py-8">
          {isLoading && (
            <div className="flex justify-center items-center h-80 rounded-xl bg-muted">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          )}
          {error && (
            <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4 text-destructive">
              Failed to load articles. Please try again later.
            </div>
          )}
          {!searchQuery && featuredArticle && (
            <div className="animate-fade-in">
              <ArticleCard article={featuredArticle} variant="featured" />
            </div>
          )}
        </section>

        {/* Latest Articles */}
        <section className="container mx-auto px-4 py-12">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-headline text-2xl md:text-3xl font-bold text-foreground">
              {searchQuery ? "Search Results" : "Latest Stories"}
            </h2>
            {!searchQuery && (
              <Link to="/category/technology">
                <Button variant="ghost" className="gap-1">
                  See all
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            )}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.length > 0 ? (
              (searchQuery ? articles : latestArticles).map(
                (article, index) => (
                  <div
                    key={article.id}
                    className="animate-fade-in-up"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <ArticleCard article={article} />
                  </div>
                )
              )
            ) : (
              <div className="col-span-full text-center py-8 text-muted-foreground">
                {isLoading ? "Loading articles..." : "No articles found"}
              </div>
            )}
          </div>
        </section>

        {!searchQuery && (
          <>
            {/* Features Section */}
            <FeaturesSection />

            {/* Categories Section */}
            <CategorySection />
          </>
        )}

        {/* CTA Section */}
        <section className="gradient-hero py-20">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Never Miss a Story
            </h2>
            <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
              Join thousands of readers who get the most important news
              delivered to their inbox daily.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full sm:flex-1 px-4 py-3 rounded-lg bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary-foreground/30"
              />
              <Button variant="accent" size="xl" className="w-full sm:w-auto">
                Subscribe
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
