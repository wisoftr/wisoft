
import { HeroSection } from '@/components/home/HeroSection';
import { ServicesHighlight } from '@/components/home/ServicesHighlight';
import { ClientLogos } from '@/components/home/ClientLogos';
import { PortfolioPreview } from '@/components/home/PortfolioPreview';
import { TestimonialsSection } from '@/components/home/TestimonialsSection';
import { BlogPreview } from '@/components/home/BlogPreview';
import { CTASection } from '@/components/home/CTASection';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <ClientLogos />
        <ServicesHighlight />
        <PortfolioPreview />
        <TestimonialsSection />
        <BlogPreview />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
