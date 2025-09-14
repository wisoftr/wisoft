
import { MainLayout } from '@/components/layout/MainLayout';
import { serviceCategories } from '@/data/services';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import * as Icons from 'lucide-react';

export default function ServicesPage() {
  return (
    <MainLayout>
      <div className="pt-20">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-4">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
                Our Services
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                Comprehensive digital solutions to help your business thrive in the modern marketplace
              </p>
            </div>
          </div>
        </section>

        {/* Services Categories */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-16">
              {serviceCategories.map((category) => (
                <div key={category.id} className="space-y-8">
                  <div className="text-center space-y-4">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                      {category.title}
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                      {category.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {category.services.map((service) => {
                      const IconComponent = Icons[service.icon as keyof typeof Icons] as any;
                      
                      return (
                        <Card key={service.id} className="group hover:shadow-lg transition-all duration-300">
                          <CardHeader>
                            <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                              {IconComponent && <IconComponent className="h-6 w-6 text-white" />}
                            </div>
                            <CardTitle className="text-xl">{service.title}</CardTitle>
                            <CardDescription>{service.description}</CardDescription>
                          </CardHeader>
                          <CardContent className="space-y-4">
                            <div className="space-y-2">
                              <h4 className="font-semibold text-sm">Key Features:</h4>
                              <ul className="space-y-1">
                                {service.features.slice(0, 4).map((feature, index) => (
                                  <li key={index} className="text-sm text-gray-600 dark:text-gray-400 flex items-center">
                                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-2"></div>
                                    {feature}
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {service.pricing && (
                              <div className="pt-4 border-t">
                                <div className="flex justify-between items-center">
                                  <span className="text-sm text-gray-600 dark:text-gray-400">Starting from</span>
                                  <Badge variant="secondary" className="text-lg font-bold">
                                    ${service.pricing.basic}
                                  </Badge>
                                </div>
                              </div>
                            )}

                            <Button asChild className="w-full">
                              <Link href={`/services/${category.id}/${service.id}`}>
                                Learn More
                                <ArrowRight className="ml-2 h-4 w-4" />
                              </Link>
                            </Button>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </MainLayout>
  );
}
