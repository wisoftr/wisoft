
export interface Testimonial {
  id: string;
  name: string;
  position: string;
  company: string;
  image: string;
  content: string;
  rating: number;
  project: string;
  industry: string;
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    position: 'CEO',
    company: 'StyleHub Fashion',
    image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    content: 'DevSparks India transformed our online presence completely. Our e-commerce platform now converts 45% better, and the user experience is exceptional. Their team understood our vision and delivered beyond expectations.',
    rating: 5,
    project: 'E-Commerce Platform',
    industry: 'Fashion & Retail'
  },
  {
    id: '2',
    name: 'Michael Chen',
    position: 'CTO',
    company: 'TaskFlow Pro',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    content: 'The SaaS platform DevSparks built for us is incredibly robust and scalable. Our user retention improved to 92%, and the real-time collaboration features have been game-changing for our customers.',
    rating: 5,
    project: 'Project Management SaaS',
    industry: 'Software & Technology'
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    position: 'Marketing Director',
    company: 'TechCorp Solutions',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    content: 'Our website redesign resulted in 120% more organic traffic and 85% more qualified leads. DevSparks India\'s attention to SEO and user experience is unmatched. Highly recommended!',
    rating: 5,
    project: 'Corporate Website Redesign',
    industry: 'Technology Consulting'
  },
  {
    id: '4',
    name: 'David Thompson',
    position: 'Founder',
    company: 'FitLife App',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    content: 'The mobile app DevSparks developed exceeded all our expectations. We hit 50K downloads in just 3 months with a 78% daily active user rate. Their technical expertise is outstanding.',
    rating: 5,
    project: 'Fitness Mobile App',
    industry: 'Health & Fitness'
  },
  {
    id: '5',
    name: 'Lisa Wang',
    position: 'Brand Manager',
    company: 'Bella Vista Restaurant',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
    content: 'The complete brand identity and website DevSparks created for us increased our brand recognition by 200% and customer footfall by 65%. Their creative vision is exceptional.',
    rating: 5,
    project: 'Brand Identity & Website',
    industry: 'Food & Beverage'
  },
  {
    id: '6',
    name: 'Robert Kumar',
    position: 'Head of Analytics',
    company: 'FinanceFlow Analytics',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face',
    content: 'The analytics dashboard DevSparks built processes data 10x faster than our previous system. Our analyst productivity improved by 55%, and report generation is now 90% faster.',
    rating: 5,
    project: 'Analytics Dashboard',
    industry: 'Financial Technology'
  },
  {
    id: '7',
    name: 'Amanda Foster',
    position: 'VP Marketing',
    company: 'GrowthTech Inc',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop&crop=face',
    content: 'DevSparks India\'s digital marketing strategies increased our online visibility by 300%. Their SEO and PPC campaigns generated high-quality leads that converted at 40% higher rates.',
    rating: 5,
    project: 'Digital Marketing Campaign',
    industry: 'Technology'
  },
  {
    id: '8',
    name: 'James Wilson',
    position: 'Operations Manager',
    company: 'AutoFlow Systems',
    image: 'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?w=150&h=150&fit=crop&crop=face',
    content: 'The business automation tools DevSparks implemented saved us 40 hours per week in manual processes. The ROI was evident within the first month of implementation.',
    rating: 5,
    project: 'Business Automation',
    industry: 'Manufacturing'
  }
];
