
import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { ArrowRight, CheckCircle, Star } from 'lucide-react';

export default function SaaSProductsPage() {
  const saasProducts = [
    {
      id: 'project-manager-pro',
      name: 'ProjectManager Pro',
      description: 'Complete project management solution with team collaboration, time tracking, and advanced reporting.',
      features: [
        'Real-time collaboration',
        'Gantt charts and timelines',
        'Time tracking',
        'Team management',
        'Advanced reporting',
        'API integrations'
      ],
      pricing: {
        starter: 29,
        professional: 59,
        enterprise: 99
      },
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop',
      rating: 4.8,
      users: '10K+',
      category: 'Project Management'
    },
    {
      id: 'analytics-dashboard',
      name: 'Analytics Dashboard',
      description: 'Advanced analytics platform with real-time data visualization and business intelligence.',
      features: [
        'Real-time data visualization',
        'Custom reporting',
        'User role management',
        'API integrations',
        'Export functionality',
        'Mobile responsive'
      ],
      pricing: {
        starter: 49,
        professional: 99,
        enterprise: 199
      },
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
      rating: 4.9,
      users: '5K+',
      category: 'Analytics'
    },
    {
      id: 'ecommerce-builder',
      name: 'E-Commerce Builder',
      description: 'No-code e-commerce platform to build and manage your online store with ease.',
      features: [
        'Drag & drop builder',
        'Payment gateway integration',
        'Inventory management',
        'Order processing',
        'Mobile optimization',
        'SEO tools'
      ],
      pricing: {
        starter: 39,
        professional: 79,
        enterprise: 149
      },
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop',
      rating: 4.7,
      users: '15K+',
      category: 'E-Commerce'
    },
    {
      id: 'crm-suite',
      name: 'CRM Suite',
      description: 'Customer relationship management platform to manage leads, customers, and sales pipeline.',
      features: [
        'Lead management',
        'Sales pipeline',
        'Customer profiles',
        'Email automation',
        'Reporting & analytics',
        'Third-party integrations'
      ],
      pricing: {
        starter: 35,
        professional: 69,
        enterprise: 129
      },
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop',
      rating: 4.6,
      users: '8K+',
      category: 'CRM'
    }
  ];

  return (
    <MainLayout>
      <div className="pt-20">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-4">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
                Our SaaS Products
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                Powerful software solutions designed to streamline your business operations and drive growth
              </p>
            </div>
          </div>
        </section>

        {/* Products Grid */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {saasProducts.map((product) => (
                <Card key={product.id} className="overflow-hidden hover:shadow-xl transition-all duration-300">
                  <div className="relative">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge variant="secondary">{product.category}</Badge>
                    </div>
                    <div className="absolute top-4 right-4 bg-white dark:bg-gray-800 rounded-lg px-2 py-1 flex items-center space-x-1">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="text-sm font-medium">{product.rating}</span>
                    </div>
                  </div>
                  
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-xl">{product.name}</CardTitle>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                          {product.users} active users
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-blue-600">
                          ${product.pricing.starter}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          /month
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <p className="text-gray-600 dark:text-gray-300">
                      {product.description}
                    </p>
                    
                    <div className="space-y-2">
                      <h4 className="font-semibold text-sm">Key Features:</h4>
                      <ul className="space-y-1">
                        {product.features.map((feature, index) => (
                          <li key={index} className="text-sm text-gray-600 dark:text-gray-400 flex items-center">
                            <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-2 pt-4 border-t">
                      <div className="text-center">
                        <div className="text-lg font-bold text-gray-900 dark:text-white">
                          ${product.pricing.starter}
                        </div>
                        <div className="text-xs text-gray-600 dark:text-gray-400">Starter</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-gray-900 dark:text-white">
                          ${product.pricing.professional}
                        </div>
                        <div className="text-xs text-gray-600 dark:text-gray-400">Professional</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-gray-900 dark:text-white">
                          ${product.pricing.enterprise}
                        </div>
                        <div className="text-xs text-gray-600 dark:text-gray-400">Enterprise</div>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <Button className="flex-1">
                        Start Free Trial
                      </Button>
                      <Button variant="outline" asChild>
                        <Link href={`/saas-products/${product.id}`}>
                          Learn More
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gray-50 dark:bg-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                Need a Custom SaaS Solution?
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                We also build custom SaaS applications tailored to your specific business needs. 
                Let's discuss your requirements.
              </p>
              <Button asChild size="lg">
                <Link href="/contact">
                  Get Custom Quote
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </div>
    </MainLayout>
  );
}
