

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  benefits: string[];
  pricing?: {
    basic: number;
    premium: number;
    enterprise: number;
  };
}

export interface ServiceCategory {
  id: string;
  title: string;
  description: string;
  services: Service[];
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    description: 'Comprehensive digital marketing solutions to grow your online presence',
    services: [
      {
        id: 'seo',
        title: 'Search Engine Optimization',
        description: 'Improve your website\'s visibility and ranking on search engines',
        icon: 'Search',
        features: [
          'Keyword Research & Analysis',
          'On-Page SEO Optimization',
          'Technical SEO Audit',
          'Link Building Strategy',
          'Local SEO',
          'SEO Performance Tracking'
        ],
        benefits: [
          'Increased organic traffic',
          'Better search rankings',
          'Higher conversion rates',
          'Long-term ROI'
        ],
        pricing: {
          basic: 999,
          premium: 1999,
          enterprise: 3999
        }
      },
      {
        id: 'social-media',
        title: 'Social Media Marketing',
        description: 'Build and engage your audience across all social platforms',
        icon: 'Share2',
        features: [
          'Social Media Strategy',
          'Content Creation & Curation',
          'Community Management',
          'Social Media Advertising',
          'Influencer Partnerships',
          'Analytics & Reporting'
        ],
        benefits: [
          'Increased brand awareness',
          'Better customer engagement',
          'Higher lead generation',
          'Improved brand loyalty'
        ],
        pricing: {
          basic: 799,
          premium: 1499,
          enterprise: 2999
        }
      },
      {
        id: 'ppc',
        title: 'Pay-Per-Click Advertising',
        description: 'Drive targeted traffic with strategic paid advertising campaigns',
        icon: 'Target',
        features: [
          'Google Ads Management',
          'Facebook & Instagram Ads',
          'LinkedIn Advertising',
          'Campaign Optimization',
          'A/B Testing',
          'ROI Tracking'
        ],
        benefits: [
          'Immediate traffic boost',
          'Precise targeting',
          'Measurable results',
          'Cost-effective advertising'
        ],
        pricing: {
          basic: 1299,
          premium: 2499,
          enterprise: 4999
        }
      },
      {
        id: 'content-marketing',
        title: 'Content Marketing',
        description: 'Create compelling content that drives engagement and conversions',
        icon: 'FileText',
        features: [
          'Content Strategy Development',
          'Blog Writing & Management',
          'Video Content Creation',
          'Infographic Design',
          'Email Newsletters',
          'Content Distribution'
        ],
        benefits: [
          'Improved brand authority',
          'Better SEO performance',
          'Higher engagement rates',
          'Increased lead generation'
        ],
        pricing: {
          basic: 899,
          premium: 1699,
          enterprise: 3299
        }
      },
      {
        id: 'email-marketing',
        title: 'Email Marketing',
        description: 'Build relationships and drive sales with targeted email campaigns',
        icon: 'Mail',
        features: [
          'Email Campaign Design',
          'List Building & Segmentation',
          'Automation Workflows',
          'A/B Testing',
          'Performance Analytics',
          'CRM Integration'
        ],
        benefits: [
          'Higher conversion rates',
          'Better customer retention',
          'Increased sales',
          'Cost-effective marketing'
        ],
        pricing: {
          basic: 599,
          premium: 1199,
          enterprise: 2399
        }
      },
      {
        id: 'influencer-marketing',
        title: 'Influencer Marketing',
        description: 'Leverage influencer partnerships to expand your reach',
        icon: 'Users',
        features: [
          'Influencer Research & Outreach',
          'Campaign Strategy',
          'Content Collaboration',
          'Performance Tracking',
          'ROI Analysis',
          'Long-term Partnerships'
        ],
        benefits: [
          'Expanded brand reach',
          'Authentic brand advocacy',
          'Higher engagement rates',
          'Improved brand credibility'
        ],
        pricing: {
          basic: 1499,
          premium: 2999,
          enterprise: 5999
        }
      }
    ]
  },
  {
    id: 'web-development',
    title: 'Web Development & Design',
    description: 'Custom web solutions that drive results and enhance user experience',
    services: [
      {
        id: 'custom-websites',
        title: 'Custom Website Development',
        description: 'Tailored websites built to meet your specific business needs',
        icon: 'Code',
        features: [
          'Custom Design & Development',
          'Responsive Web Design',
          'CMS Integration',
          'SEO-Friendly Structure',
          'Performance Optimization',
          'Security Implementation'
        ],
        benefits: [
          'Unique brand identity',
          'Better user experience',
          'Improved search rankings',
          'Higher conversion rates'
        ],
        pricing: {
          basic: 2999,
          premium: 5999,
          enterprise: 12999
        }
      },
      {
        id: 'ecommerce',
        title: 'E-Commerce Solutions',
        description: 'Complete online store solutions to maximize your sales',
        icon: 'ShoppingCart',
        features: [
          'E-commerce Platform Setup',
          'Payment Gateway Integration',
          'Inventory Management',
          'Order Processing System',
          'Mobile Optimization',
          'Analytics & Reporting'
        ],
        benefits: [
          'Increased online sales',
          'Better customer experience',
          'Streamlined operations',
          'Scalable growth'
        ],
        pricing: {
          basic: 4999,
          premium: 9999,
          enterprise: 19999
        }
      },
      {
        id: 'landing-pages',
        title: 'Landing Page Design',
        description: 'High-converting landing pages optimized for your campaigns',
        icon: 'MousePointer',
        features: [
          'Conversion-Focused Design',
          'A/B Testing Setup',
          'Mobile Optimization',
          'Fast Loading Speed',
          'Analytics Integration',
          'Lead Capture Forms'
        ],
        benefits: [
          'Higher conversion rates',
          'Better campaign ROI',
          'Improved user experience',
          'Faster time to market'
        ],
        pricing: {
          basic: 1499,
          premium: 2999,
          enterprise: 5999
        }
      },
      {
        id: 'dashboards',
        title: 'Custom Dashboards',
        description: 'Data visualization and business intelligence dashboards',
        icon: 'BarChart3',
        features: [
          'Custom Dashboard Design',
          'Real-time Data Integration',
          'Interactive Visualizations',
          'User Role Management',
          'Mobile Responsive',
          'API Integrations'
        ],
        benefits: [
          'Better data insights',
          'Improved decision making',
          'Streamlined workflows',
          'Enhanced productivity'
        ],
        pricing: {
          basic: 3999,
          premium: 7999,
          enterprise: 15999
        }
      },
      {
        id: 'ui-ux-design',
        title: 'UI/UX Design',
        description: 'User-centered design that enhances engagement and usability',
        icon: 'Palette',
        features: [
          'User Research & Analysis',
          'Wireframing & Prototyping',
          'Visual Design',
          'Usability Testing',
          'Design System Creation',
          'Responsive Design'
        ],
        benefits: [
          'Better user experience',
          'Higher engagement rates',
          'Improved conversion rates',
          'Stronger brand identity'
        ],
        pricing: {
          basic: 2499,
          premium: 4999,
          enterprise: 9999
        }
      },
      {
        id: 'maintenance',
        title: 'Website Maintenance',
        description: 'Ongoing support and maintenance to keep your website running smoothly',
        icon: 'Settings',
        features: [
          'Regular Updates & Backups',
          'Security Monitoring',
          'Performance Optimization',
          'Bug Fixes & Support',
          'Content Updates',
          '24/7 Monitoring'
        ],
        benefits: [
          'Improved website security',
          'Better performance',
          'Reduced downtime',
          'Peace of mind'
        ],
        pricing: {
          basic: 299,
          premium: 599,
          enterprise: 1199
        }
      }
    ]
  },
  {
    id: 'conversion-optimization',
    title: 'Conversion Optimization & Branding',
    description: 'Optimize your funnel and build a strong brand presence',
    services: [
      {
        id: 'funnel-design',
        title: 'Sales Funnel Design',
        description: 'Strategic funnel design to maximize conversions at every stage',
        icon: 'TrendingUp',
        features: [
          'Funnel Strategy Development',
          'Landing Page Optimization',
          'Email Sequence Creation',
          'Conversion Tracking',
          'A/B Testing',
          'Performance Analytics'
        ],
        benefits: [
          'Higher conversion rates',
          'Better lead quality',
          'Increased revenue',
          'Improved ROI'
        ],
        pricing: {
          basic: 1999,
          premium: 3999,
          enterprise: 7999
        }
      },
      {
        id: 'ab-testing',
        title: 'A/B Testing',
        description: 'Data-driven testing to optimize your marketing performance',
        icon: 'TestTube',
        features: [
          'Test Strategy Development',
          'Multivariate Testing',
          'Statistical Analysis',
          'Performance Reporting',
          'Implementation Support',
          'Ongoing Optimization'
        ],
        benefits: [
          'Data-driven decisions',
          'Improved conversion rates',
          'Better user experience',
          'Reduced risk'
        ],
        pricing: {
          basic: 1299,
          premium: 2499,
          enterprise: 4999
        }
      },
      {
        id: 'reputation-management',
        title: 'Online Reputation Management',
        description: 'Protect and enhance your brand\'s online reputation',
        icon: 'Shield',
        features: [
          'Reputation Monitoring',
          'Review Management',
          'Crisis Communication',
          'Brand Mention Tracking',
          'Content Strategy',
          'Reputation Recovery'
        ],
        benefits: [
          'Improved brand image',
          'Better customer trust',
          'Higher conversion rates',
          'Crisis prevention'
        ],
        pricing: {
          basic: 999,
          premium: 1999,
          enterprise: 3999
        }
      },
      {
        id: 'promotions',
        title: 'Promotional Campaigns',
        description: 'Strategic promotional campaigns to boost sales and engagement',
        icon: 'Megaphone',
        features: [
          'Campaign Strategy',
          'Creative Development',
          'Multi-channel Promotion',
          'Performance Tracking',
          'ROI Analysis',
          'Campaign Optimization'
        ],
        benefits: [
          'Increased brand awareness',
          'Higher sales volume',
          'Better customer engagement',
          'Improved market share'
        ],
        pricing: {
          basic: 1499,
          premium: 2999,
          enterprise: 5999
        }
      },
      {
        id: 'loyalty-referral',
        title: 'Loyalty & Referral Systems',
        description: 'Build customer loyalty and drive referrals with strategic programs',
        icon: 'Heart',
        features: [
          'Loyalty Program Design',
          'Referral System Setup',
          'Reward Management',
          'Customer Segmentation',
          'Performance Analytics',
          'Program Optimization'
        ],
        benefits: [
          'Increased customer retention',
          'Higher lifetime value',
          'More referrals',
          'Better customer satisfaction'
        ],
        pricing: {
          basic: 1799,
          premium: 3499,
          enterprise: 6999
        }
      }
    ]
  },
  {
    id: 'saas-solutions',
    title: 'SaaS Solutions',
    description: 'Scalable software solutions for modern businesses',
    services: [
      {
        id: 'subscription-websites',
        title: 'Subscription Websites',
        description: 'Complete subscription-based platforms with recurring billing',
        icon: 'CreditCard',
        features: [
          'Subscription Management',
          'Recurring Billing',
          'User Authentication',
          'Payment Processing',
          'Analytics Dashboard',
          'API Integration'
        ],
        benefits: [
          'Recurring revenue model',
          'Scalable architecture',
          'Better user management',
          'Automated billing'
        ],
        pricing: {
          basic: 5999,
          premium: 11999,
          enterprise: 23999
        }
      },
      {
        id: 'prediction-platforms',
        title: 'AI Prediction Platforms',
        description: 'Machine learning platforms for business intelligence and forecasting',
        icon: 'Brain',
        features: [
          'Machine Learning Models',
          'Data Analytics',
          'Predictive Algorithms',
          'Real-time Processing',
          'Custom Dashboards',
          'API Access'
        ],
        benefits: [
          'Better business insights',
          'Improved forecasting',
          'Data-driven decisions',
          'Competitive advantage'
        ],
        pricing: {
          basic: 7999,
          premium: 15999,
          enterprise: 31999
        }
      },
      {
        id: 'payment-gateways',
        title: 'Payment Gateway Integration',
        description: 'Secure payment processing solutions for your business',
        icon: 'Wallet',
        features: [
          'Multiple Payment Methods',
          'Secure Transactions',
          'Fraud Protection',
          'Real-time Processing',
          'Reporting & Analytics',
          'Compliance Management'
        ],
        benefits: [
          'Secure transactions',
          'Better conversion rates',
          'Reduced fraud risk',
          'Global payment support'
        ],
        pricing: {
          basic: 2999,
          premium: 5999,
          enterprise: 11999
        }
      },
      {
        id: 'tech-platforms',
        title: 'Tech-Enabled Platforms',
        description: 'Custom technology platforms to digitize your business processes',
        icon: 'Cpu',
        features: [
          'Custom Platform Development',
          'API Integration',
          'Database Design',
          'User Management',
          'Scalable Architecture',
          'Third-party Integrations'
        ],
        benefits: [
          'Streamlined operations',
          'Better efficiency',
          'Scalable growth',
          'Competitive advantage'
        ],
        pricing: {
          basic: 9999,
          premium: 19999,
          enterprise: 39999
        }
      },
      {
        id: 'api-integrations',
        title: 'API Integrations',
        description: 'Seamless integration with third-party services and platforms',
        icon: 'Plug',
        features: [
          'Third-party API Integration',
          'Custom API Development',
          'Data Synchronization',
          'Real-time Updates',
          'Error Handling',
          'Documentation'
        ],
        benefits: [
          'Improved connectivity',
          'Better data flow',
          'Reduced manual work',
          'Enhanced functionality'
        ],
        pricing: {
          basic: 1999,
          premium: 3999,
          enterprise: 7999
        }
      }
    ]
  },
  {
    id: 'specialized-solutions',
    title: 'Specialized Solutions',
    description: 'Advanced solutions for specific business needs',
    services: [
      {
        id: 'blockchain',
        title: 'Blockchain Development',
        description: 'Secure blockchain solutions for decentralized applications and smart contracts',
        icon: 'Link',
        features: [
          'Smart Contract Development',
          'DApp Development',
          'Blockchain Integration',
          'Cryptocurrency Solutions',
          'NFT Platforms',
          'Security Audits'
        ],
        benefits: [
          'Enhanced security',
          'Decentralized operations',
          'Transparent transactions',
          'Future-proof technology'
        ],
        pricing: {
          basic: 7999,
          premium: 15999,
          enterprise: 31999
        }
      },
      {
        id: 'web3',
        title: 'Web3 Solutions',
        description: 'Next-generation web applications with decentralized features',
        icon: 'Globe',
        features: [
          'Web3 Application Development',
          'Wallet Integration',
          'DeFi Solutions',
          'Token Development',
          'DAO Platforms',
          'Metaverse Integration'
        ],
        benefits: [
          'Decentralized ownership',
          'Enhanced user control',
          'New revenue models',
          'Innovation leadership'
        ],
        pricing: {
          basic: 8999,
          premium: 17999,
          enterprise: 35999
        }
      },
      {
        id: 'digital-signature',
        title: 'Digital Signature Workflows',
        description: 'Secure digital signature solutions for document management',
        icon: 'FileSignature',
        features: [
          'Digital Signature Integration',
          'Document Workflow Management',
          'Compliance & Security',
          'Audit Trail',
          'Multi-party Signing',
          'Template Management'
        ],
        benefits: [
          'Faster document processing',
          'Improved security',
          'Better compliance',
          'Reduced paperwork'
        ],
        pricing: {
          basic: 2499,
          premium: 4999,
          enterprise: 9999
        }
      },
      {
        id: 'multi-role-login',
        title: 'Multi-Role Login Systems',
        description: 'Advanced user authentication and role management systems',
        icon: 'Users2',
        features: [
          'Role-based Access Control',
          'Multi-factor Authentication',
          'User Management',
          'Permission Management',
          'Single Sign-On',
          'Security Monitoring'
        ],
        benefits: [
          'Enhanced security',
          'Better user management',
          'Improved compliance',
          'Streamlined access'
        ],
        pricing: {
          basic: 3499,
          premium: 6999,
          enterprise: 13999
        }
      },
      {
        id: 'automation-tools',
        title: 'Business Automation Tools',
        description: 'Custom automation solutions to streamline your business processes',
        icon: 'Zap',
        features: [
          'Process Automation',
          'Workflow Design',
          'Integration Capabilities',
          'Monitoring & Alerts',
          'Custom Triggers',
          'Performance Analytics'
        ],
        benefits: [
          'Increased efficiency',
          'Reduced manual work',
          'Better accuracy',
          'Cost savings'
        ],
        pricing: {
          basic: 4999,
          premium: 9999,
          enterprise: 19999
        }
      }
    ]
  }
];
