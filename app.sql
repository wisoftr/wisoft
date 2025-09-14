
-- Articles table for Latest Insights & Tips section
CREATE TABLE articles (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    title_tr VARCHAR(255) NOT NULL,
    excerpt TEXT NOT NULL,
    excerpt_tr TEXT NOT NULL,
    content TEXT NOT NULL,
    content_tr TEXT NOT NULL,
    image_url VARCHAR(500),
    author VARCHAR(100) NOT NULL,
    author_tr VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    category_tr VARCHAR(50) NOT NULL,
    tags TEXT[],
    tags_tr TEXT[],
    published BOOLEAN DEFAULT true,
    featured BOOLEAN DEFAULT false,
    view_count INTEGER DEFAULT 0,
    create_time TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    modify_time TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Index for better performance
CREATE INDEX idx_articles_published ON articles(published);
CREATE INDEX idx_articles_featured ON articles(featured);
CREATE INDEX idx_articles_create_time ON articles(create_time DESC);

-- Insert sample articles for Latest Insights & Tips
INSERT INTO articles (title, title_tr, excerpt, excerpt_tr, content, content_tr, image_url, author, author_tr, category, category_tr, tags, tags_tr, featured) VALUES
('The Future of Web Development: Trends to Watch in 2024', 'Web Geliştirmenin Geleceği: 2024''te İzlenmesi Gereken Trendler', 'Discover the latest trends shaping the future of web development, from AI integration to progressive web apps.', 'AI entegrasyonundan ilerici web uygulamalarına kadar web geliştirmenin geleceğini şekillendiren en son trendleri keşfedin.', 'Web development is evolving rapidly with new technologies and methodologies. In 2024, we''re seeing significant advances in AI-powered development tools, serverless architectures, and enhanced user experiences. This comprehensive guide explores the key trends that will define the industry.', 'Web geliştirme, yeni teknolojiler ve metodolojilerle hızla gelişiyor. 2024''te AI destekli geliştirme araçları, sunucusuz mimariler ve gelişmiş kullanıcı deneyimlerinde önemli ilerlemeler görüyoruz. Bu kapsamlı rehber, sektörü tanımlayacak temel trendleri inceliyor.', 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=600&fit=crop', 'John Smith', 'Ahmet Yılmaz', 'Technology', 'Teknoloji', ARRAY['web development', 'trends', 'AI', 'future'], ARRAY['web geliştirme', 'trendler', 'yapay zeka', 'gelecek'], true),

('Building Scalable Mobile Applications: Best Practices', 'Ölçeklenebilir Mobil Uygulamalar Geliştirme: En İyi Uygulamalar', 'Learn essential strategies for creating mobile apps that can handle millions of users while maintaining performance.', 'Performansı korurken milyonlarca kullanıcıyı kaldırabilecek mobil uygulamalar oluşturmak için temel stratejileri öğrenin.', 'Creating scalable mobile applications requires careful planning and implementation of proven architectural patterns. This article covers performance optimization, database design, caching strategies, and deployment best practices that ensure your app can grow with your user base.', 'Ölçeklenebilir mobil uygulamalar oluşturmak, kanıtlanmış mimari kalıpların dikkatli planlanması ve uygulanmasını gerektirir. Bu makale, uygulamanızın kullanıcı tabanınızla birlikte büyüyebilmesini sağlayan performans optimizasyonu, veritabanı tasarımı, önbellekleme stratejileri ve dağıtım en iyi uygulamalarını kapsar.', 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop', 'Sarah Johnson', 'Elif Kaya', 'Mobile Development', 'Mobil Geliştirme', ARRAY['mobile', 'scalability', 'performance', 'architecture'], ARRAY['mobil', 'ölçeklenebilirlik', 'performans', 'mimari'], true),

('Blockchain Integration in Modern Business Solutions', 'Modern İş Çözümlerinde Blockchain Entegrasyonu', 'Explore how blockchain technology is revolutionizing business processes and creating new opportunities for innovation.', 'Blockchain teknolojisinin iş süreçlerini nasıl devrimleştirdiğini ve yenilik için yeni fırsatlar yarattığını keşfedin.', 'Blockchain technology is no longer just about cryptocurrencies. Modern businesses are leveraging blockchain for supply chain management, digital identity verification, smart contracts, and decentralized applications. This guide explains practical implementation strategies and real-world use cases.', 'Blockchain teknolojisi artık sadece kripto paralarla ilgili değil. Modern işletmeler tedarik zinciri yönetimi, dijital kimlik doğrulama, akıllı sözleşmeler ve merkezi olmayan uygulamalar için blockchain''den yararlanıyor. Bu rehber pratik uygulama stratejilerini ve gerçek dünya kullanım durumlarını açıklıyor.', 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&h=600&fit=crop', 'Michael Chen', 'Mehmet Özkan', 'Blockchain', 'Blockchain', ARRAY['blockchain', 'business', 'innovation', 'web3'], ARRAY['blockchain', 'iş', 'yenilik', 'web3'], true);
