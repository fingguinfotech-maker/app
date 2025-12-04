import React from 'react';
import { Users, Target, Award, Heart } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';

const values = [
  {
    icon: Target,
    title: 'Innovation First',
    description: 'We push the boundaries of AI technology to deliver cutting-edge solutions.'
  },
  {
    icon: Users,
    title: 'Customer Focus',
    description: 'Your success is our success. We prioritize understanding and meeting your needs.'
  },
  {
    icon: Award,
    title: 'Excellence',
    description: 'We maintain the highest standards in everything we do, from code to customer service.'
  },
  {
    icon: Heart,
    title: 'Ethics & Responsibility',
    description: 'We believe in developing AI responsibly with transparency and accountability.'
  }
];

const About = () => {
  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">About Gen AI</h1>
          <div className="h-1 w-24 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Leading the future of artificial intelligence with innovative solutions and expert services.
          </p>
        </div>

        {/* Mission Section */}
        <div className="mb-20">
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Our Mission</h2>
            <p className="text-lg text-gray-700 text-center max-w-4xl mx-auto leading-relaxed">
              To empower businesses with transformative AI solutions that drive innovation, efficiency, and growth. We
              believe in making artificial intelligence accessible, practical, and beneficial for organizations of all
              sizes.
            </p>
          </div>
        </div>

        {/* Story Section */}
        <div className="mb-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  Founded with a vision to democratize artificial intelligence, Gen AI has grown into a leading provider
                  of enterprise AI solutions. Our journey began with a simple belief: that AI should be accessible and
                  beneficial to all businesses, not just tech giants.
                </p>
                <p>
                  Over the years, we've helped hundreds of organizations transform their operations, unlock new insights
                  from their data, and create innovative products powered by AI. Our team of experts brings together
                  decades of experience in machine learning, data science, and software engineering.
                </p>
                <p>
                  Today, we continue to push the boundaries of what's possible with AI, working on cutting-edge projects
                  that shape the future of technology and business.
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg p-12 text-white">
              <div className="space-y-8">
                <div>
                  <div className="text-5xl font-bold mb-2">500+</div>
                  <div className="text-blue-100">Clients Served</div>
                </div>
                <div>
                  <div className="text-5xl font-bold mb-2">1000+</div>
                  <div className="text-blue-100">AI Projects Completed</div>
                </div>
                <div>
                  <div className="text-5xl font-bold mb-2">150+</div>
                  <div className="text-blue-100">AI Experts</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Values</h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              These core values guide everything we do and shape our culture.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, idx) => (
              <Card key={idx} className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-6 text-center">
                  <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                  <p className="text-gray-700">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-blue-600 rounded-lg p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Join Our Team</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            We're always looking for talented individuals who are passionate about AI and want to make an impact.
          </p>
          <button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors">
            View Open Positions
          </button>
        </div>
      </div>
    </div>
  );
};

export default About;