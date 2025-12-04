import React from 'react';
import { Card, CardContent } from '../components/ui/card';

const partners = [
  {
    id: 1,
    name: 'OpenAI',
    logo: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=200&q=80',
    description: 'Advanced AI models and GPT integration'
  },
  {
    id: 2,
    name: 'Google Cloud AI',
    logo: 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=200&q=80',
    description: 'Cloud infrastructure and ML services'
  },
  {
    id: 3,
    name: 'Microsoft Azure',
    logo: 'https://images.unsplash.com/photo-1618761714954-0b8cd0026356?w=200&q=80',
    description: 'Enterprise AI solutions and cloud platform'
  },
  {
    id: 4,
    name: 'NVIDIA',
    logo: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?w=200&q=80',
    description: 'GPU computing and AI acceleration'
  },
  {
    id: 5,
    name: 'AWS',
    logo: 'https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?w=200&q=80',
    description: 'Cloud services and machine learning'
  },
  {
    id: 6,
    name: 'Anthropic',
    logo: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=200&q=80',
    description: 'Safe and responsible AI systems'
  }
];

const Partners = () => {
  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">Our Partners</h1>
          <div className="h-1 w-24 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            We collaborate with industry-leading technology partners to deliver cutting-edge AI solutions and services.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {partners.map((partner) => (
            <Card key={partner.id} className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-8 text-center">
                <div className="mb-6">
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="w-32 h-32 object-cover mx-auto rounded-lg"
                  />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{partner.name}</h3>
                <p className="text-gray-700">{partner.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-20 bg-blue-50 rounded-lg p-12 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Become a Partner</h2>
          <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
            Interested in partnering with us? Let's explore how we can work together to drive innovation.
          </p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
            Contact Partnership Team
          </button>
        </div>
      </div>
    </div>
  );
};

export default Partners;