import { Link } from 'react-router-dom';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, User } from 'lucide-react';
import type { ArticleWithDetails } from '@/types/types';
import { format } from 'date-fns';

interface ArticleCardProps {
  article: ArticleWithDetails;
}

export default function ArticleCard({ article }: ArticleCardProps) {
  const publishedDate = article.published_at 
    ? format(new Date(article.published_at), 'MMM dd, yyyy')
    : format(new Date(article.created_at), 'MMM dd, yyyy');

  return (
    <Link to={`/article/${article.slug}`}>
      <Card className="h-full hover:shadow-hover transition-all duration-300 group">
        {article.featured_image && (
          <div className="overflow-hidden rounded-t-lg">
            <img
              src={article.featured_image}
              alt={article.title}
              className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        )}
        <CardHeader>
          <div className="flex items-center gap-2 mb-2">
            {article.category && (
              <Badge variant="secondary" className="text-xs">
                {article.category.name}
              </Badge>
            )}
          </div>
          <h3 className="text-xl font-bold group-hover:text-primary transition-colors line-clamp-2">
            {article.title}
          </h3>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground line-clamp-3">
            {article.excerpt || article.content.substring(0, 150) + '...'}
          </p>
        </CardContent>
        <CardFooter className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            <span>{publishedDate}</span>
          </div>
          {article.author && (
            <div className="flex items-center gap-1">
              <User className="h-4 w-4" />
              <span>{article.author.username || 'Admin'}</span>
            </div>
          )}
        </CardFooter>
      </Card>
    </Link>
  );
}
