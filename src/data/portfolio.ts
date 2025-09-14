
export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  category: 'web' | 'saas' | 'ecommerce' | 'mobile' | 'branding';
  image: string;
  technologies: string[];
  features: string[];
  results: {
    metric: string;
    value: string;
    description: string;
  }[];
  clientName: string;
  industry: string;
  projectDuration: string;
  projectUrl?: string;
  caseStudyUrl?: string;
}

export const portfolioItems: PortfolioItem[] = [
  {
    id: 'ecommerce-fashion-store',
    title: 'Fashion E-Commerce Platform',
    description: 'A modern e-commerce platform for a fashion retailer with advanced filtering, wishlist functionality, and seamless checkout experience.',
    category: 'ecommerce',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop',
    technologies: ['Next.js', 'Stripe', 'PostgreSQL', 'Tailwind CSS', 'Vercel'],
    features: [
      'Advanced product filtering',
      'Wishlist and favorites',
      'Multi-step checkout',
      'Inventory management',
      'Order tracking',
      'Customer reviews'
    ],
    results: [
      {
        metric: 'Conversion Rate',
        value: '+45%',
        description: 'Increase in conversion rate after redesign'
      },
      {
        metric: 'Page Load Speed',
        value: '2.1s',
        description: 'Average page load time improvement'
      },
      {
        metric: 'Mobile Sales',
        value: '+60%',
        description: 'Increase in mobile commerce sales'
      }
    ],
    clientName: 'StyleHub Fashion',
    industry: 'Fashion & Retail',
    projectDuration: '3 months',
    projectUrl: 'https://stylehub-demo.com',
    caseStudyUrl: '/portfolio/stylehub-case-study'
  },
  {
    id: 'saas-project-management',
    title: 'Project Management SaaS',
    description: 'A comprehensive project management platform with team collaboration, time tracking, and advanced reporting features.',
    category: 'saas',
    image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=600&fit=crop',
    technologies: ['React', 'Node.js', 'MongoDB', 'Socket.io', 'AWS'],
    features: [
      'Real-time collaboration',
      'Gantt charts and timelines',
      'Time tracking',
      'Team management',
      'Advanced reporting',
      'API integrations'
    ],
    results: [
      {
        metric: 'User Productivity',
        value: '+35%',
        description: 'Improvement in team productivity metrics'
      },
      {
        metric: 'User Retention',
        value: '92%',
        description: 'Monthly active user retention rate'
      },
      {
        metric: 'Customer Satisfaction',
        value: '4.8/5',
        description: 'Average customer satisfaction score'
      }
    ],
    clientName: 'TaskFlow Pro',
    industry: 'Software & Technology',
    projectDuration: '6 months',
    projectUrl: 'https://taskflow-demo.com',
    caseStudyUrl: '/portfolio/taskflow-case-study'
  },
  {
    id: 'corporate-website-redesign',
    title: 'Corporate Website Redesign',
    description: 'Complete redesign of a corporate website with focus on user experience, lead generation, and brand positioning.',
    category: 'web',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
    technologies: ['Next.js', 'Sanity CMS', 'Framer Motion', 'Tailwind CSS'],
    features: [
      'Modern responsive design',
      'Content management system',
      'Lead generation forms',
      'SEO optimization',
      'Performance optimization',
      'Analytics integration'
    ],
    results: [
      {
        metric: 'Organic Traffic',
        value: '+120%',
        description: 'Increase in organic search traffic'
      },
      {
        metric: 'Lead Generation',
        value: '+85%',
        description: 'Improvement in qualified leads'
      },
      {
        metric: 'Bounce Rate',
        value: '-40%',
        description: 'Reduction in bounce rate'
      }
    ],
    clientName: 'TechCorp Solutions',
    industry: 'Technology Consulting',
    projectDuration: '2 months',
    projectUrl: 'https://techcorp-demo.com',
    caseStudyUrl: '/portfolio/techcorp-case-study'
  },
  {
    id: 'mobile-fitness-app',
    title: 'Fitness Tracking Mobile App',
    description: 'A comprehensive fitness tracking app with workout plans, nutrition tracking, and social features.',
    category: 'mobile',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop',
    technologies: ['React Native', 'Firebase', 'Redux', 'Stripe', 'Push Notifications'],
    features: [
      'Workout tracking',
      'Nutrition logging',
      'Social challenges',
      'Progress analytics',
      'Personal trainer chat',
      'Premium subscriptions'
    ],
    results: [
      {
        metric: 'App Downloads',
        value: '50K+',
        description: 'Downloads in first 3 months'
      },
      {
        metric: 'User Engagement',
        value: '78%',
        description: 'Daily active user rate'
      },
      {
        metric: 'Premium Conversion',
        value: '12%',
        description: 'Free to premium conversion rate'
      }
    ],
    clientName: 'FitLife App',
    industry: 'Health & Fitness',
    projectDuration: '4 months',
    caseStudyUrl: '/portfolio/fitlife-case-study'
  },
  {
    id: 'restaurant-brand-identity',
    title: 'Restaurant Brand Identity',
    description: 'Complete brand identity design for a premium restaurant chain including logo, website, and marketing materials.',
    category: 'branding',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop',
    technologies: ['Adobe Creative Suite', 'Figma', 'WordPress', 'Print Design'],
    features: [
      'Logo and brand identity',
      'Website design',
      'Menu design',
      'Marketing materials',
      'Social media templates',
      'Brand guidelines'
    ],
    results: [
      {
        metric: 'Brand Recognition',
        value: '+200%',
        description: 'Increase in brand recognition'
      },
      {
        metric: 'Customer Footfall',
        value: '+65%',
        description: 'Increase in restaurant visits'
      },
      {
        metric: 'Social Engagement',
        value: '+150%',
        description: 'Improvement in social media engagement'
      }
    ],
    clientName: 'Bella Vista Restaurant',
    industry: 'Food & Beverage',
    projectDuration: '2 months',
    projectUrl: 'https://bellavista-demo.com',
    caseStudyUrl: '/portfolio/bellavista-case-study'
  },
  {
    id: 'fintech-dashboard',
    title: 'FinTech Analytics Dashboard',
    description: 'Advanced analytics dashboard for a fintech company with real-time data visualization and reporting.',
    category: 'saas',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
    technologies: ['React', 'D3.js', 'Python', 'PostgreSQL', 'Docker'],
    features: [
      'Real-time data visualization',
      'Custom reporting',
      'User role management',
      'API integrations',
      'Export functionality',
      'Mobile responsive'
    ],
    results: [
      {
        metric: 'Data Processing',
        value: '10x',
        description: 'Faster data processing speed'
      },
      {
        metric: 'User Efficiency',
        value: '+55%',
        description: 'Improvement in analyst productivity'
      },
      {
        metric: 'Report Generation',
        value: '90%',
        description: 'Reduction in report generation time'
      }
    ],
    clientName: 'FinanceFlow Analytics',
    industry: 'Financial Technology',
    projectDuration: '5 months',
    caseStudyUrl: '/portfolio/financeflow-case-study'
  }
];

export const portfolioCategories = [
  { id: 'all', label: 'All Projects' },
  { id: 'web', label: 'Web Development' },
  { id: 'saas', label: 'SaaS Solutions' },
  { id: 'ecommerce', label: 'E-Commerce' },
  { id: 'mobile', label: 'Mobile Apps' },
  { id: 'branding', label: 'Branding' }
];
