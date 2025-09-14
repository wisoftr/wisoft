
"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Calendar, Clock, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/contexts/LanguageContext';
import { api } from '@/lib/api-client';

interface Article {
  id: number;
  title: string;
  title_tr: string;
  excerpt: string;
  excerpt_tr: string;
  content: string;
  content_tr: string;
  image_url: string;
  author: string;
  author_tr: string;
  category: string;
  category_tr: string;
  tags: string[];
  tags_tr: string[];
  published: boolean;
  featured: boolean;
  view_count: number;
  create_time: string;
  modify_time: string;
}

export function BlogPreview() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const { t, language } = useLanguage();

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        setLoading(true);
        const data = await api.get<Article[]>('/articles', { limit: '3' });
        setArticles(data);
      } catch (error) {
        console.error('Failed to fetch articles:', error);
        // Fallback to static data if API fails
        setArticles([
          {
            id: 1,
            title: 'The Future of Web Development: Trends to Watch in 2024',
            title_tr: 'Web Geliştirmenin Geleceği: 2024\'te İzlenmesi Gereken Trendler',
            excerpt: 'Explore the latest trends shaping web development, from AI integration to progressive web apps and the rise of headless architectures.',
            excerpt_tr: 'AI entegrasyonundan progressive web uygulamalarına ve headless mimarilerin yükselişine kadar web geliştirmeyi şekillendiren en son trendleri keşfedin.',
            content: '',
            content_tr: '',
            image_url: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800&h=400&fit=crop',
            author: 'Raj Patel',
            author_tr: 'Raj Patel',
            category: 'Web Development',
            category_tr: 'Web Geliştirme',
            tags: ['Web Development', 'AI', 'PWA', 'WebAssembly', 'Trends'],
            tags_tr: ['Web Geliştirme', 'AI', 'PWA', 'WebAssembly', 'Trendler'],
            published: true,
            featured: true,
            view_count: 1250,
            create_time: '2024-01-15T10:00:00Z',
            modify_time: '2024-01-15T10:00:00Z'
          },
          {
            id: 2,
            title: '10 SEO Strategies That Actually Work in 2024',
            title_tr: '2024\'te Gerçekten İşe Yarayan 10 SEO Stratejisi',
            excerpt: 'Discover proven SEO techniques that drive real results, from technical optimization to content strategies that rank.',
            excerpt_tr: 'Teknik optimizasyondan sıralama yapan içerik stratejilerine kadar gerçek sonuçlar veren kanıtlanmış SEO tekniklerini keşfedin.',
            content: '',
            content_tr: '',
            image_url: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=800&h=400&fit=crop',
            author: 'Priya Sharma',
            author_tr: 'Priya Sharma',
            category: 'SEO',
            category_tr: 'SEO',
            tags: ['SEO', 'Digital Marketing', 'Google', 'Rankings', 'Strategy'],
            tags_tr: ['SEO', 'Dijital Pazarlama', 'Google', 'Sıralama', 'Strateji'],
            published: true,
            featured: true,
            view_count: 980,
            create_time: '2024-01-12T14:30:00Z',
            modify_time: '2024-01-12T14:30:00Z'
          },
          {
            id: 3,
            title: 'E-Commerce Conversion Optimization: A Complete Guide',
            title_tr: 'E-Ticaret Dönüşüm Optimizasyonu: Kapsamlı Rehber',
            excerpt: 'Learn how to optimize your online store for maximum conversions with proven techniques and real-world examples.',
            excerpt_tr: 'Kanıtlanmış teknikler ve gerçek dünya örnekleriyle online mağazanızı maksimum dönüşüm için nasıl optimize edeceğinizi öğrenin.',
            content: '',
            content_tr: '',
            image_url: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=400&fit=crop',
            author: 'Amit Kumar',
            author_tr: 'Amit Kumar',
            category: 'E-Commerce',
            category_tr: 'E-Ticaret',
            tags: ['E-Commerce', 'Conversion Optimization', 'UX', 'Sales', 'CRO'],
            tags_tr: ['E-Ticaret', 'Dönüşüm Optimizasyonu', 'UX', 'Satış', 'CRO'],
            published: true,
            featured: true,
            view_count: 756,
            create_time: '2024-01-10T09:15:00Z',
            modify_time: '2024-01-10T09:15:00Z'
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchArticles();
  }, []);

  const getLocalizedValue = (enValue: string, trValue: string) => {
    return language === 'tr' ? trValue : enValue;
  };

  const calculateReadTime = (content: string) => {
    const wordsPerMinute = 200;
    const wordCount = content.split(' ').length;
    return Math.ceil(wordCount / wordsPerMinute) || 5;
  };

  if (loading) {
    return (
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
              {t('blog.title')}
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              {t('blog.subtitle')}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="animate-pulse">
                <div className="h-48 bg-gray-200 dark:bg-gray-700"></div>
                <CardHeader className="space-y-2">
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
                  <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded"></div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-2/3"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
            {t('blog.title')}
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            {t('blog.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.slice(0, 3).map((article) => (
            <Card key={article.id} className="group overflow-hidden hover:shadow-xl transition-all duration-300">
              <div className="relative overflow-hidden">
                <Image
                  src={article.image_url || 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800&h=400&fit=crop'}
                  alt={getLocalizedValue(article.title, article.title_tr)}
                  width={400}
                  height={200}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <Badge variant="secondary">
                    {getLocalizedValue(article.category, article.category_tr)}
                  </Badge>
                </div>
              </div>
              
              <CardHeader className="space-y-2">
                <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>{new Date(article.create_time).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>{calculateReadTime(article.content || article.excerpt)} {t('blog.minRead')}</span>
                  </div>
                </div>
                
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 transition-colors line-clamp-2">
                  <Link href={`/blog/${article.id}`}>
                    {getLocalizedValue(article.title, article.title_tr)}
                  </Link>
                </h3>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-3">
                  {getLocalizedValue(article.excerpt, article.excerpt_tr)}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <User className="h-4 w-4 text-gray-400" />
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {getLocalizedValue(article.author, article.author_tr)}
                    </span>
                  </div>
                  
                  <Button variant="ghost" size="sm" asChild>
                    <Link href={`/blog/${article.id}`}>
                      {t('blog.readMore')}
                      <ArrowRight className="ml-1 h-3 w-3" />
                    </Link>
                  </Button>
                </div>
                
                <div className="flex flex-wrap gap-1">
                  {(language === 'tr' ? article.tags_tr : article.tags)?.slice(0, 3).map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button asChild size="lg">
            <Link href="/blog">
              {t('blog.viewAll')}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
