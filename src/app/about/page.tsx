
import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';
import Image from 'next/image';

export default function AboutPage() {
  return (
    <MainLayout>
      <div className="pt-20">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-4">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
                About Wisoft Tr
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                We're a passionate team of digital experts dedicated to helping businesses thrive in the digital age
              </p>
            </div>
          </div>
        </section>

        {/* Company Story */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                  Our Story
                </h2>
                <div className="space-y-4 text-gray-600 dark:text-gray-300">
                  <p>
                    Founded in 2019, Wisoft Tr began as a small team of passionate developers and marketers 
                    who believed that every business deserves access to world-class digital solutions.
                  </p>
                  <p>
                    Today, we've grown into Turkey's leading full-stack digital agency, having helped over 
                    150 businesses transform their digital presence and achieve remarkable growth.
                  </p>
                  <p>
                    Our mission is simple: to bridge the gap between innovative technology and business success, 
                    making digital transformation accessible and effective for companies of all sizes.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600">500+</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Projects Completed</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600">150+</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Happy Clients</div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <Image
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop"
                  alt="Our Team"
                  width={600}
                  height={400}
                  className="rounded-2xl shadow-xl"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 bg-gray-50 dark:bg-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                Our Values
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                The principles that guide everything we do
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  title: 'Innovation',
                  description: 'We stay ahead of the curve, constantly exploring new technologies and methodologies.',
                  icon: '🚀'
                },
                {
                  title: 'Quality',
                  description: 'We deliver exceptional results that exceed expectations and drive real business value.',
                  icon: '⭐'
                },
                {
                  title: 'Transparency',
                  description: 'We believe in open communication and keeping our clients informed every step of the way.',
                  icon: '🔍'
                },
                {
                  title: 'Partnership',
                  description: 'We work as an extension of your team, committed to your long-term success.',
                  icon: '🤝'
                }
              ].map((value, index) => (
                <Card key={index} className="text-center p-6">
                  <CardContent className="space-y-4">
                    <div className="text-4xl">{value.icon}</div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                      {value.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Our Expertise */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                Our Expertise
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                We specialize in cutting-edge technologies and proven methodologies
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: 'Digital Marketing',
                  skills: ['SEO & SEM', 'Social Media Marketing', 'Content Marketing', 'PPC Advertising', 'Email Marketing', 'Influencer Marketing']
                },
                {
                  title: 'Web Development',
                  skills: ['React & Next.js', 'Node.js & Express', 'Python & Django', 'Database Design', 'API Development', 'Cloud Deployment']
                },
                {
                  title: 'SaaS Solutions',
                  skills: ['Subscription Platforms', 'Payment Integration', 'User Management', 'Analytics Dashboards', 'API Integrations', 'Scalable Architecture']
                },
                {
                  title: 'Blockchain & Web3',
                  skills: ['Smart Contracts', 'DApp Development', 'NFT Platforms', 'DeFi Solutions', 'Wallet Integration', 'Token Development']
                },
                {
                  title: 'UI/UX Design',
                  skills: ['User Research', 'Wireframing', 'Prototyping', 'Visual Design', 'Usability Testing', 'Design Systems']
                },
                {
                  title: 'Business Automation',
                  skills: ['Process Automation', 'Workflow Design', 'Integration Solutions', 'Custom Tools', 'Performance Analytics', 'Optimization']
                }
              ].map((expertise, index) => (
                <Card key={index} className="p-6">
                  <CardContent className="space-y-4">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                      {expertise.title}
                    </h3>
                    <ul className="space-y-2">
                      {expertise.skills.map((skill, skillIndex) => (
                        <li key={skillIndex} className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </div>
    </MainLayout>
  );
}
