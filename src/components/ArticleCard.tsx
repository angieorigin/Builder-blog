import { Link } from "react-router-dom";
import { Calendar, Clock, User, ArrowRight } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Article } from "@/data/articles";
import { cn } from "@/lib/utils";

interface ArticleCardProps {
  article: Article;
  featured?: boolean;
  compact?: boolean;
}

const ArticleCard = ({
  article,
  featured = false,
  compact = false,
}: ArticleCardProps) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (compact) {
    return (
      <Card className="card-hover group">
        <CardContent className="p-4">
          <div className="flex space-x-4">
            <img
              src={article.imageUrl}
              alt={article.title}
              className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
            />
            <div className="flex-1 min-w-0">
              <Badge variant="secondary" className="mb-2">
                {article.category}
              </Badge>
              <h3 className="font-semibold text-sm leading-tight line-clamp-2 group-hover:text-primary transition-colors">
                {article.title}
              </h3>
              <div className="flex items-center mt-2 text-xs text-muted-foreground space-x-3">
                <div className="flex items-center">
                  <Calendar className="w-3 h-3 mr-1" />
                  {formatDate(article.publishedAt)}
                </div>
                <div className="flex items-center">
                  <Clock className="w-3 h-3 mr-1" />
                  {article.readTime}m read
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card
      className={cn(
        "card-hover group overflow-hidden",
        featured && "md:col-span-2 md:row-span-2",
      )}
    >
      <div className={cn("relative", featured ? "h-64 md:h-80" : "h-48")}>
        <img
          src={article.imageUrl}
          alt={article.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute top-4 left-4">
          <Badge className="bg-tech-600 text-white">{article.category}</Badge>
        </div>
        {featured && (
          <div className="absolute top-4 right-4">
            <Badge variant="destructive">Featured</Badge>
          </div>
        )}
      </div>

      <CardContent className={cn("p-6", featured && "md:p-8")}>
        <h3
          className={cn(
            "font-bold leading-tight line-clamp-2 group-hover:text-primary transition-colors",
            featured ? "text-xl md:text-2xl mb-3" : "text-lg mb-2",
          )}
        >
          {article.title}
        </h3>
        <p
          className={cn(
            "text-muted-foreground line-clamp-2",
            featured ? "text-base mb-4" : "text-sm mb-3",
          )}
        >
          {article.excerpt}
        </p>

        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <User className="w-4 h-4 mr-1" />
              {article.author}
            </div>
            <div className="flex items-center">
              <Calendar className="w-4 h-4 mr-1" />
              {formatDate(article.publishedAt)}
            </div>
            <div className="flex items-center">
              <Clock className="w-4 h-4 mr-1" />
              {article.readTime}m read
            </div>
          </div>
        </div>

        {article.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4">
            {article.tags.slice(0, 3).map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </CardContent>

      <CardFooter className={cn("px-6 pb-6", featured && "md:px-8 md:pb-8")}>
        <Button asChild className="w-full group/btn">
          <Link to={`/article/${article.id}`}>
            Read More
            <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ArticleCard;
