
export interface TeamMember {
  id: string;
  name: string;
  position: string;
  bio: string;
  image: string;
  skills: string[];
  experience: string;
  education: string;
  social: {
    linkedin?: string;
    twitter?: string;
    github?: string;
  };
}

export const teamMembers: TeamMember[] = [
  {
    id: 'raj-patel',
    name: 'Raj Patel',
    position: 'Founder & CEO',
    bio: 'Visionary leader with 12+ years of experience in digital marketing and web development. Passionate about helping businesses grow through innovative digital solutions.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face',
    skills: ['Strategic Planning', 'Business Development', 'Digital Strategy', 'Team Leadership'],
    experience: '12+ years',
    education: 'MBA in Marketing, IIM Bangalore',
    social: {
      linkedin: 'https://linkedin.com/in/rajpatel',
      twitter: 'https://twitter.com/rajpatel'
    }
  },
  {
    id: 'priya-sharma',
    name: 'Priya Sharma',
    position: 'Head of Digital Marketing',
    bio: 'SEO and digital marketing expert with proven track record of driving organic growth and improving conversion rates for diverse clients.',
    image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face',
    skills: ['SEO', 'PPC', 'Content Marketing', 'Analytics', 'Social Media'],
    experience: '8+ years',
    education: 'Masters in Digital Marketing, Delhi University',
    social: {
      linkedin: 'https://linkedin.com/in/priyasharma',
      twitter: 'https://twitter.com/priyasharma'
    }
  },
  {
    id: 'amit-kumar',
    name: 'Amit Kumar',
    position: 'Lead Full-Stack Developer',
    bio: 'Full-stack developer specializing in modern web technologies. Expert in React, Node.js, and cloud architecture with focus on scalable solutions.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face',
    skills: ['React', 'Node.js', 'Python', 'AWS', 'PostgreSQL', 'Docker'],
    experience: '10+ years',
    education: 'B.Tech Computer Science, IIT Delhi',
    social: {
      linkedin: 'https://linkedin.com/in/amitkumar',
      github: 'https://github.com/amitkumar'
    }
  },
  {
    id: 'ananya-reddy',
    name: 'Ananya Reddy',
    position: 'Senior UI/UX Designer',
    bio: 'Creative designer with expertise in user-centered design. Passionate about creating intuitive interfaces that enhance user experience and drive conversions.',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=300&h=300&fit=crop&crop=face',
    skills: ['UI/UX Design', 'Figma', 'Adobe Creative Suite', 'Prototyping', 'User Research'],
    experience: '6+ years',
    education: 'Masters in Design, NID Ahmedabad',
    social: {
      linkedin: 'https://linkedin.com/in/ananyareddy',
      twitter: 'https://twitter.com/ananyareddy'
    }
  },
  {
    id: 'vikram-singh',
    name: 'Vikram Singh',
    position: 'SaaS Product Manager',
    bio: 'Product management expert with experience in building and scaling SaaS products. Focused on user needs and data-driven product decisions.',
    image: 'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?w=300&h=300&fit=crop&crop=face',
    skills: ['Product Strategy', 'Agile', 'Data Analysis', 'User Research', 'Roadmap Planning'],
    experience: '7+ years',
    education: 'MBA in Product Management, ISB Hyderabad',
    social: {
      linkedin: 'https://linkedin.com/in/vikramsingh',
      twitter: 'https://twitter.com/vikramsingh'
    }
  },
  {
    id: 'sneha-gupta',
    name: 'Sneha Gupta',
    position: 'Social Media Strategist',
    bio: 'Social media expert specializing in community building and social commerce. Proven track record of growing engaged audiences and driving sales.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face',
    skills: ['Social Media Strategy', 'Content Creation', 'Community Management', 'Influencer Marketing'],
    experience: '5+ years',
    education: 'Masters in Mass Communication, Jamia Millia Islamia',
    social: {
      linkedin: 'https://linkedin.com/in/snehagupta',
      twitter: 'https://twitter.com/snehagupta'
    }
  }
];
