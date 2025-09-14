
"use client";

import { useState } from 'react';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import { serviceCategories } from '@/data/services';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils';

export function MegaMenu() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const { t } = useLanguage();

  return (
    <div className="relative">
      <button
        className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400"
        onMouseEnter={() => setActiveMenu('services')}
        onMouseLeave={() => setActiveMenu(null)}
      >
        {t('nav.services')}
        <ChevronDown className="h-4 w-4" />
      </button>

      {activeMenu === 'services' && (
        <div
          className="absolute top-full left-0 z-50 w-screen max-w-6xl bg-white dark:bg-gray-900 shadow-xl border border-gray-200 dark:border-gray-700 rounded-lg mt-1"
          onMouseEnter={() => setActiveMenu('services')}
          onMouseLeave={() => setActiveMenu(null)}
        >
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {serviceCategories.map((category) => (
                <div key={category.id} className="space-y-3">
                  <h3 className="font-semibold text-gray-900 dark:text-white text-sm">
                    {category.title}
                  </h3>
                  <ul className="space-y-2">
                    {category.services.slice(0, 4).map((service) => (
                      <li key={service.id}>
                        <Link
                          href={`/services/${category.id}/${service.id}`}
                          className="block text-sm text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors"
                        >
                          {service.title}
                        </Link>
                      </li>
                    ))}
                    {category.services.length > 4 && (
                      <li>
                        <Link
                          href={`/services/${category.id}`}
                          className="block text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 font-medium"
                        >
                          View all →
                        </Link>
                      </li>
                    )}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/services"
                  className="text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                >
                  {t('services.viewAll')} →
                </Link>
                <Link
                  href="/portfolio"
                  className="text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                >
                  {t('portfolio.viewAll')} →
                </Link>
                <Link
                  href="/contact"
                  className="text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                >
                  {t('nav.getQuote')} →
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
