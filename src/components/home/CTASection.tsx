
"use client";

import Link from 'next/link';
import { ArrowRight, Phone, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';

export function CTASection() {
  const { t } = useLanguage();

  const handleGetQuote = () => {
    const phoneNumber = '+905552696626';
    const message = encodeURIComponent('Merhaba! Web sitenizden geliyorum ve hizmetleriniz hakkında bilgi almak istiyorum.');
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              {t('cta.title')}
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              {t('cta.subtitle')}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button onClick={handleGetQuote} size="lg" variant="secondary" className="text-lg px-8 py-3">
              {t('cta.consultation')}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            
            <div className="flex items-center space-x-6 text-white">
              <div className="flex items-center space-x-2">
                <Phone className="h-5 w-5" />
                <span>+90 555 269 66 26</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-5 w-5" />
                <span>hello@wisoft.tr</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-blue-400">
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">24/7</div>
              <div className="text-blue-100">{t('cta.support')}</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">{t('cta.free')}</div>
              <div className="text-blue-100">{t('cta.initial')}</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">30 {t('common.days')}</div>
              <div className="text-blue-100">{t('cta.guarantee')}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
