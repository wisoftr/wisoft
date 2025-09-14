
"use client";

import { useEffect, useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

const clientLogos = [
  { name: 'TechCorp', logo: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=120&h=60&fit=crop' },
  { name: 'StyleHub', logo: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=120&h=60&fit=crop' },
  { name: 'TaskFlow', logo: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=120&h=60&fit=crop' },
  { name: 'FitLife', logo: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=120&h=60&fit=crop' },
  { name: 'BellaVista', logo: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=120&h=60&fit=crop' },
  { name: 'FinanceFlow', logo: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=120&h=60&fit=crop' },
  { name: 'GrowthTech', logo: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=120&h=60&fit=crop' },
  { name: 'AutoFlow', logo: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=120&h=60&fit=crop' }
];

export function ClientLogos() {
  const [isVisible, setIsVisible] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            {t('clients.title')}
          </h2>
          <p className="text-gray-600 dark:text-gray-300">
            {t('clients.subtitle')}
          </p>
        </div>

        <div className="relative overflow-hidden">
          <div 
            className={`flex space-x-12 transition-transform duration-1000 ${
              isVisible ? 'animate-scroll' : ''
            }`}
          >
            {/* First set of logos */}
            {clientLogos.map((client, index) => (
              <div
                key={`first-${index}`}
                className="flex-shrink-0 w-32 h-16 flex items-center justify-center bg-white dark:bg-gray-700 rounded-lg shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="text-lg font-bold text-gray-600 dark:text-gray-300">
                  {client.name}
                </div>
              </div>
            ))}
            
            {/* Duplicate set for seamless loop */}
            {clientLogos.map((client, index) => (
              <div
                key={`second-${index}`}
                className="flex-shrink-0 w-32 h-16 flex items-center justify-center bg-white dark:bg-gray-700 rounded-lg shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="text-lg font-bold text-gray-600 dark:text-gray-300">
                  {client.name}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-600">500+</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">{t('clients.stat.projects')}</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600">150+</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">{t('clients.stat.clients')}</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600">98%</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">{t('clients.stat.satisfaction')}</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600">5+</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">{t('clients.stat.experience')}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
