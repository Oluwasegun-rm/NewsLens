import { Sparkles, Layers, Zap } from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "AI-Powered Summaries",
    description: "Natural language processing generates concise summaries, helping you grasp key points instantly.",
  },
  {
    icon: Layers,
    title: "Smart Categorization",
    description: "Articles are automatically organized into category-based feeds for improved content discovery.",
  },
  {
    icon: Zap,
    title: "Real-Time Updates",
    description: "Stay informed with continuously updated news feeds from trusted sources worldwide.",
  },
];

const FeaturesSection = () => {
  return (
    <section className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-foreground mb-4">
            Smarter News Discovery
          </h2>
          <p className="text-muted-foreground">
            Our platform uses advanced NLP techniques to organize and summarize news, 
            making it easier than ever to stay informed.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="text-center p-8 rounded-xl bg-background border border-border hover:shadow-card-hover transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-accent/10 text-accent mb-6">
                <feature.icon className="h-7 w-7" />
              </div>
              <h3 className="font-headline text-xl font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
