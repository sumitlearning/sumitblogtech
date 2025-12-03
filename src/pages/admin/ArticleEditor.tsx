import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { articlesApi, categoriesApi } from '@/db/api';
import type { Category, ArticleFormData } from '@/types/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/components/auth/AuthProvider';
import { ArrowLeft, Save, FileText, CalendarIcon } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form';
import ImageUpload from '@/components/common/ImageUpload';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

export default function ArticleEditor() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(!!id);

  const form = useForm<ArticleFormData>({
    defaultValues: {
      title: '',
      slug: '',
      content: '',
      excerpt: '',
      category_id: 0,
      featured_image: '',
      published: false,
      published_at: undefined,
    },
  });

  useEffect(() => {
    if (user?.role !== 'admin') {
      toast({
        title: 'Access Denied',
        description: 'You do not have permission to access this page.',
        variant: 'destructive',
      });
      navigate('/');
      return;
    }

    loadCategories();
    if (id) {
      loadArticle(id);
    }
  }, [user, id]);

  const loadCategories = async () => {
    try {
      const data = await categoriesApi.getCategories();
      setCategories(data);
    } catch (error) {
      console.error('Error loading categories:', error);
    }
  };

  const loadArticle = async (articleId: string) => {
    try {
      setInitialLoading(true);
      const articles = await articlesApi.getAllArticles();
      const article = articles.find(a => a.id === Number(articleId));
      
      if (!article) {
        toast({
          title: 'Not Found',
          description: 'Article not found.',
          variant: 'destructive',
        });
        navigate('/admin/articles');
        return;
      }

      form.reset({
        title: article.title,
        slug: article.slug,
        content: article.content,
        excerpt: article.excerpt || '',
        category_id: article.category_id || 0,
        featured_image: article.featured_image || '',
        published: article.published,
        published_at: article.published_at || undefined,
      });
    } catch (error) {
      console.error('Error loading article:', error);
      toast({
        title: 'Error',
        description: 'Failed to load article.',
        variant: 'destructive',
      });
    } finally {
      setInitialLoading(false);
    }
  };

  // Auto-generate slug from title
  const handleTitleChange = (value: string) => {
    form.setValue('title', value);
    
    // Only auto-generate slug if it's empty or matches the previous auto-generated slug
    const currentSlug = form.getValues('slug');
    if (!currentSlug || !id) {
      const autoSlug = value
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
      form.setValue('slug', autoSlug);
    }
  };

  const onSubmit = async (data: ArticleFormData, isDraft: boolean = false) => {
    setLoading(true);

    try {
      const slug = data.slug || data.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');

      const submitData = {
        ...data,
        slug,
        published: !isDraft && data.published,
      };

      if (id) {
        await articlesApi.updateArticle(Number(id), submitData);
        toast({
          title: 'Success',
          description: isDraft ? 'Draft saved successfully.' : 'Article updated successfully.',
        });
      } else {
        await articlesApi.createArticle(submitData as any);
        toast({
          title: 'Success',
          description: isDraft ? 'Draft saved successfully.' : 'Article created successfully.',
        });
      }
      navigate('/admin/articles');
    } catch (error) {
      console.error('Error saving article:', error);
      toast({
        title: 'Error',
        description: 'Failed to save article. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSaveDraft = () => {
    form.setValue('published', false);
    form.handleSubmit((data) => onSubmit(data, true))();
  };

  const handlePublish = () => {
    form.setValue('published', true);
    if (!form.getValues('published_at')) {
      form.setValue('published_at', new Date().toISOString());
    }
    form.handleSubmit((data) => onSubmit(data, false))();
  };

  if (user?.role !== 'admin' || initialLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-primary text-primary-foreground py-12">
        <div className="container mx-auto px-4">
          <Button
            variant="ghost"
            onClick={() => navigate('/admin/articles')}
            className="mb-4 text-primary-foreground hover:bg-primary-foreground/10"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Articles
          </Button>
          <h1 className="text-4xl font-bold">
            {id ? 'Edit Article' : 'Create New Article'}
          </h1>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <Card>
          <CardHeader>
            <CardTitle>Article Details</CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit((data) => onSubmit(data, false))} className="space-y-6">
                {/* Title */}
                <FormField
                  control={form.control}
                  name="title"
                  rules={{ required: 'Title is required' }}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Title *</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="Enter article title" 
                          {...field}
                          onChange={(e) => handleTitleChange(e.target.value)}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Slug */}
                <FormField
                  control={form.control}
                  name="slug"
                  rules={{ required: 'URL slug is required' }}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Page URL / Slug *</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="article-url-slug" 
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>
                        The URL-friendly version of the title. Auto-generated from title but can be customized.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Featured Image */}
                <FormField
                  control={form.control}
                  name="featured_image"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Featured Image</FormLabel>
                      <FormControl>
                        <ImageUpload
                          value={field.value}
                          onChange={field.onChange}
                          onClear={() => field.onChange('')}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Excerpt */}
                <FormField
                  control={form.control}
                  name="excerpt"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Excerpt</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Brief summary of the article (optional)" 
                          className="min-h-20"
                          {...field} 
                        />
                      </FormControl>
                      <FormDescription>
                        A short description that appears in article cards and search results
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Content */}
                <FormField
                  control={form.control}
                  name="content"
                  rules={{ required: 'Content is required' }}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Blog Content *</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Write your article content here... You can use Markdown formatting." 
                          className="min-h-96 font-mono"
                          {...field} 
                        />
                      </FormControl>
                      <FormDescription>
                        Write your blog post content. Supports Markdown formatting.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Category */}
                <FormField
                  control={form.control}
                  name="category_id"
                  rules={{ required: 'Category is required' }}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Category *</FormLabel>
                      <FormControl>
                        <div className="flex flex-wrap gap-2">
                          {categories.map((category) => (
                            <Button
                              key={category.id}
                              type="button"
                              variant={field.value === category.id ? 'default' : 'outline'}
                              size="sm"
                              onClick={() => field.onChange(category.id)}
                            >
                              {category.name}
                            </Button>
                          ))}
                        </div>
                      </FormControl>
                      <FormDescription>
                        Select the category that best fits your article
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Publish Date & Time */}
                <FormField
                  control={form.control}
                  name="published_at"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel>Publish Date & Time</FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant="outline"
                              className={cn(
                                'w-full pl-3 text-left font-normal',
                                !field.value && 'text-muted-foreground'
                              )}
                            >
                              {field.value ? (
                                format(new Date(field.value), 'PPP p')
                              ) : (
                                <span>Pick a date and time</span>
                              )}
                              <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={field.value ? new Date(field.value) : undefined}
                            onSelect={(date) => {
                              if (date) {
                                // Preserve time if already set, otherwise use current time
                                const currentDate = field.value ? new Date(field.value) : new Date();
                                date.setHours(currentDate.getHours());
                                date.setMinutes(currentDate.getMinutes());
                                field.onChange(date.toISOString());
                              }
                            }}
                            initialFocus
                          />
                          <div className="p-3 border-t">
                            <Label>Time</Label>
                            <Input
                              type="time"
                              value={
                                field.value
                                  ? format(new Date(field.value), 'HH:mm')
                                  : format(new Date(), 'HH:mm')
                              }
                              onChange={(e) => {
                                const [hours, minutes] = e.target.value.split(':');
                                const date = field.value ? new Date(field.value) : new Date();
                                date.setHours(parseInt(hours));
                                date.setMinutes(parseInt(minutes));
                                field.onChange(date.toISOString());
                              }}
                            />
                          </div>
                        </PopoverContent>
                      </Popover>
                      <FormDescription>
                        When should this article be published? Leave empty to use current time when publishing.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t">
                  <Button
                    type="button"
                    onClick={handlePublish}
                    disabled={loading}
                    className="flex-1"
                  >
                    {loading ? (
                      <>Publishing...</>
                    ) : (
                      <>
                        <Save className="h-4 w-4 mr-2" />
                        Publish
                      </>
                    )}
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={handleSaveDraft}
                    disabled={loading}
                    className="flex-1"
                  >
                    {loading ? (
                      <>Saving...</>
                    ) : (
                      <>
                        <FileText className="h-4 w-4 mr-2" />
                        Save Draft
                      </>
                    )}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => navigate('/admin/articles')}
                    disabled={loading}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
