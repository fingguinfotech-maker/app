import React from 'react';
import { FileText, Video, BookOpen, Download } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';

const resources = [
  {
    id: 1,
    type: 'Whitepaper',
    icon: FileText,
    title: 'AI Implementation Guide 2025',
    description: 'Comprehensive guide to implementing AI in enterprise environments.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&q=80'
  },
  {
    id: 2,
    type: 'Video',
    icon: Video,
    title: 'Introduction to Machine Learning',
    description: 'Learn the fundamentals of machine learning and neural networks.',
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&q=80'
  },
  {
    id: 3,
    type: 'Case Study',
    icon: BookOpen,
    title: 'Retail AI Transformation',
    description: 'How we helped a major retailer increase efficiency by 40%.',
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=400&q=80'
  },
  {
    id: 4,
    type: 'eBook',
    icon: Download,
    title: 'The Future of AI in Business',
    description: 'Explore emerging trends and predictions for AI adoption.',
    image: 'https://images.unsplash.com/photo-1666875753105-c63a6f3bdc86?w=400&q=80'
  },
  {
    id: 5,
    type: 'Whitepaper',
    icon: FileText,
    title: 'AI Ethics Framework',
    description: 'Best practices for responsible AI development and deployment.',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&q=80'
  },
  {
    id: 6,
    type: 'Case Study',
    icon: BookOpen,
    title: 'Healthcare AI Success Story',
    description: 'Improving patient outcomes with predictive analytics.',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&q=80'
  }
];

const Resources = () => {
  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">Resources</h1>
          <div className="h-1 w-24 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Explore our collection of whitepapers, case studies, and guides to learn more about AI solutions.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {resources.map((resource) => (
            <Card key={resource.id} className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <img src={resource.image} alt={resource.title} className="w-full h-48 object-cover" />
              <CardContent className="p-6">
                <div className="flex items-center space-x-2 mb-4">
                  <resource.icon className="w-5 h-5 text-blue-600" />
                  <span className="text-sm font-semibold text-blue-600">{resource.type}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{resource.title}</h3>
                <p className="text-gray-700 mb-4">{resource.description}</p>
                <button className="text-blue-600 hover:text-blue-700 font-semibold inline-flex items-center">
                  Download <Download className="w-4 h-4 ml-2" />
                </button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Resources;