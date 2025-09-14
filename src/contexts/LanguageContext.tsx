
"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'tr';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

interface LanguageProviderProps {
  children: React.ReactNode;
}

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    // Load saved language from localStorage
    const savedLanguage = localStorage.getItem('language') as Language;
    if (savedLanguage && (savedLanguage === 'en' || savedLanguage === 'tr')) {
      setLanguage(savedLanguage);
    }
  }, []);

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('language', lang);
  };

  const t = (key: string): string => {
    const translations = getTranslations(language);
    return translations[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

// Translation function
function getTranslations(language: Language): Record<string, string> {
  const translations = {
    en: {
      // Header
      'nav.home': 'Home',
      'nav.services': 'Services',
      'nav.portfolio': 'Portfolio',
      'nav.saas': 'SaaS Products',
      'nav.about': 'About',
      'nav.blog': 'Blog',
      'nav.contact': 'Contact',
      'nav.getQuote': 'Get a Quote',
      'nav.language': 'Language',

      // Hero Section
      'hero.badge': '🚀 #1 Digital Agency in Turkey',
      'hero.title': 'Grow Your Business with',
      'hero.subtitle.1': 'Digital Marketing Excellence',
      'hero.subtitle.2': 'Custom Web Development',
      'hero.subtitle.3': 'SaaS Solutions',
      'hero.subtitle.4': 'Conversion Optimization',
      'hero.description': 'We\'re a full-stack digital marketing and web development agency that helps businesses scale through innovative solutions, data-driven strategies, and cutting-edge technology.',
      'hero.benefit.1': '500+ Projects Delivered',
      'hero.benefit.2': '98% Client Satisfaction',
      'hero.benefit.3': '24/7 Support Available',
      'hero.benefit.4': 'ROI-Focused Solutions',
      'hero.cta.consultation': 'Get Free Consultation',
      'hero.cta.story': 'Watch Our Story',
      'hero.stats.projects': 'Projects',
      'hero.stats.clients': 'Happy Clients',
      'hero.stats.experience': 'Years Experience',

      // Client Logos
      'clients.title': 'Trusted by Leading Brands',
      'clients.subtitle': 'We\'ve helped over 150+ companies achieve their digital goals',
      'clients.stat.projects': 'Projects Completed',
      'clients.stat.clients': 'Happy Clients',
      'clients.stat.satisfaction': 'Client Satisfaction',
      'clients.stat.experience': 'Years Experience',

      // Services
      'services.title': 'Our Core Services',
      'services.subtitle': 'From digital marketing to custom development, we provide comprehensive solutions to help your business thrive in the digital landscape.',
      'services.learnMore': 'Learn More',
      'services.viewAll': 'View All Services',

      // Portfolio
      'portfolio.title': 'Our Recent Work',
      'portfolio.subtitle': 'Explore our portfolio of successful projects that have helped businesses achieve remarkable growth and digital transformation.',
      'portfolio.viewAll': 'View All Projects',

      // Testimonials
      'testimonials.title': 'What Our Clients Say',
      'testimonials.subtitle': 'Don\'t just take our word for it. Here\'s what our satisfied clients have to say about our work.',

      // Blog
      'blog.title': 'Latest Insights & Tips',
      'blog.subtitle': 'Stay updated with the latest trends, strategies, and insights from our experts to help you succeed in the digital world.',
      'blog.readMore': 'Read More',
      'blog.viewAll': 'View All Articles',
      'blog.minRead': 'min read',

      // CTA Section
      'cta.title': 'Ready to Transform Your Business?',
      'cta.subtitle': 'Let\'s discuss how we can help you achieve your digital goals. Get a free consultation and discover the potential of your business.',
      'cta.consultation': 'Get Free Consultation',
      'cta.support': 'Support Available',
      'cta.free': 'Free',
      'cta.initial': 'Initial Consultation',
      'cta.guarantee': 'Money Back Guarantee',

      // Footer
      'footer.description': 'Full-stack digital marketing and web development agency helping businesses grow through innovative digital solutions.',
      'footer.services': 'Services',
      'footer.quickLinks': 'Quick Links',
      'footer.getInTouch': 'Get in Touch',
      'footer.newsletter': 'Newsletter',
      'footer.newsletterDesc': 'Subscribe to get updates on latest trends and tips.',
      'footer.subscribe': 'Subscribe',
      'footer.copyright': 'Wisoft Tr. All rights reserved.',
      'footer.privacy': 'Privacy Policy',
      'footer.terms': 'Terms of Service',
      'footer.sitemap': 'Sitemap',

      // Common
      'common.loading': 'Loading...',
      'common.error': 'Error',
      'common.success': 'Success',
      'common.cancel': 'Cancel',
      'common.save': 'Save',
      'common.delete': 'Delete',
      'common.edit': 'Edit',
      'common.view': 'View',
      'common.close': 'Close',
      'common.days': 'Days',
    },
    tr: {
      // Header
      'nav.home': 'Ana Sayfa',
      'nav.services': 'Hizmetler',
      'nav.portfolio': 'Portföy',
      'nav.saas': 'SaaS Ürünler',
      'nav.about': 'Hakkımızda',
      'nav.blog': 'Blog',
      'nav.contact': 'İletişim',
      'nav.getQuote': 'Teklif Al',
      'nav.language': 'Dil',

      // Hero Section
      'hero.badge': '🚀 Türkiye\'nin #1 Dijital Ajansı',
      'hero.title': 'İşinizi Büyütün',
      'hero.subtitle.1': 'Dijital Pazarlama Mükemmelliği',
      'hero.subtitle.2': 'Özel Web Geliştirme',
      'hero.subtitle.3': 'SaaS Çözümleri',
      'hero.subtitle.4': 'Dönüşüm Optimizasyonu',
      'hero.description': 'İnovatif çözümler, veri odaklı stratejiler ve son teknoloji ile işletmelerin büyümesine yardımcı olan tam yığın dijital pazarlama ve web geliştirme ajansıyız.',
      'hero.benefit.1': '500+ Proje Teslim Edildi',
      'hero.benefit.2': '%98 Müşteri Memnuniyeti',
      'hero.benefit.3': '7/24 Destek Mevcut',
      'hero.benefit.4': 'ROI Odaklı Çözümler',
      'hero.cta.consultation': 'Ücretsiz Danışmanlık Al',
      'hero.cta.story': 'Hikayemizi İzle',
      'hero.stats.projects': 'Proje',
      'hero.stats.clients': 'Mutlu Müşteri',
      'hero.stats.experience': 'Yıl Deneyim',

      // Client Logos
      'clients.title': 'Önde Gelen Markalar Tarafından Güveniliyor',
      'clients.subtitle': '150+ şirketin dijital hedeflerine ulaşmasına yardımcı olduk',
      'clients.stat.projects': 'Tamamlanan Proje',
      'clients.stat.clients': 'Mutlu Müşteri',
      'clients.stat.satisfaction': 'Müşteri Memnuniyeti',
      'clients.stat.experience': 'Yıl Deneyim',

      // Services
      'services.title': 'Temel Hizmetlerimiz',
      'services.subtitle': 'Dijital pazarlamadan özel geliştirmeye kadar, işinizin dijital ortamda başarılı olması için kapsamlı çözümler sunuyoruz.',
      'services.learnMore': 'Daha Fazla Bilgi',
      'services.viewAll': 'Tüm Hizmetleri Görüntüle',

      // Portfolio
      'portfolio.title': 'Son Çalışmalarımız',
      'portfolio.subtitle': 'İşletmelerin olağanüstü büyüme ve dijital dönüşüm elde etmelerine yardımcı olan başarılı projelerimizi keşfedin.',
      'portfolio.viewAll': 'Tüm Projeleri Görüntüle',

      // Testimonials
      'testimonials.title': 'Müşterilerimiz Ne Diyor',
      'testimonials.subtitle': 'Sadece bizim sözümüze güvenmeyin. Memnun müşterilerimizin çalışmalarımız hakkında söylediklerini görün.',

      // Blog
      'blog.title': 'Son İçgörüler ve İpuçları',
      'blog.subtitle': 'Dijital dünyada başarılı olmanıza yardımcı olmak için uzmanlarımızdan en son trendler, stratejiler ve içgörülerle güncel kalın.',
      'blog.readMore': 'Devamını Oku',
      'blog.viewAll': 'Tüm Makaleleri Görüntüle',
      'blog.minRead': 'dk okuma',

      // CTA Section
      'cta.title': 'İşinizi Dönüştürmeye Hazır mısınız?',
      'cta.subtitle': 'Dijital hedeflerinize nasıl ulaşabileceğinizi konuşalım. Ücretsiz danışmanlık alın ve işinizin potansiyelini keşfedin.',
      'cta.consultation': 'Ücretsiz Danışmanlık Al',
      'cta.support': 'Destek Mevcut',
      'cta.free': 'Ücretsiz',
      'cta.initial': 'İlk Danışmanlık',
      'cta.guarantee': 'Para İade Garantisi',

      // Footer
      'footer.description': 'İşletmelerin yenilikçi dijital çözümlerle büyümesine yardımcı olan tam yığın dijital pazarlama ve web geliştirme ajansı.',
      'footer.services': 'Hizmetler',
      'footer.quickLinks': 'Hızlı Bağlantılar',
      'footer.getInTouch': 'İletişime Geç',
      'footer.newsletter': 'Bülten',
      'footer.newsletterDesc': 'En son trendler ve ipuçları hakkında güncellemeler almak için abone olun.',
      'footer.subscribe': 'Abone Ol',
      'footer.copyright': 'Wisoft Tr. Tüm hakları saklıdır.',
      'footer.privacy': 'Gizlilik Politikası',
      'footer.terms': 'Hizmet Şartları',
      'footer.sitemap': 'Site Haritası',

      // Common
      'common.loading': 'Yükleniyor...',
      'common.error': 'Hata',
      'common.success': 'Başarılı',
      'common.cancel': 'İptal',
      'common.save': 'Kaydet',
      'common.delete': 'Sil',
      'common.edit': 'Düzenle',
      'common.view': 'Görüntüle',
      'common.close': 'Kapat',
      'common.days': 'Gün',
    }
  };

  return translations[language] || translations.en;
}
