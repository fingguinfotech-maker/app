import React from 'react';
import { useParams } from 'react-router-dom';
import { Brain, CheckCircle, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';

const solutionData = {
  'ai-integration': {
    title: 'AI Solutions & Integration',
    subtitle: 'Transform your business with intelligent automation',
    description: 'Our AI Solutions & Integration services help you seamlessly incorporate artificial intelligence into your existing infrastructure. From initial assessment to full deployment, we guide you through every step of your AI journey.',
    features: [
      'Custom AI model development',
      'API integration and deployment',
      'Legacy system modernization',
      'Performance optimization',
      'Ongoing support and maintenance'
    ]
  },
  'machine-learning': {
    title: 'Machine Learning Platform',
    subtitle: 'Build, train, and deploy ML models at scale',
    description: 'Our comprehensive machine learning platform provides everything you need to develop and deploy sophisticated ML models. With enterprise-grade tools and infrastructure, you can accelerate your ML initiatives.',
    features: [
      'Automated model training',
      'Feature engineering tools',
      'Model versioning and tracking',
      'A/B testing capabilities',
      'Production deployment automation'
    ]
  },
  'nlp': {
    title: 'Natural Language Processing',
    subtitle: 'Unlock insights from text data',
    description: 'Leverage advanced NLP capabilities to understand, analyze, and generate human language. Our solutions help you extract valuable insights from unstructured text data.',
    features: [
      'Sentiment analysis',
      'Text classification',
      'Named entity recognition',
      'Language translation',
      'Chatbot development'
    ]
  },
  'computer-vision': {
    title: 'Computer Vision Services',
    subtitle: 'See the world through AI',
    description: 'Our computer vision services enable machines to interpret and understand visual information. From object detection to image generation, we deliver cutting-edge visual AI solutions.',
    features: [
      'Object detection and tracking',
      'Image classification',
      'Facial recognition',
      'Video analytics',
      'Image generation and enhancement'
    ]
  },
  'ai-consulting': {
    title: 'AI Consulting Services',
    subtitle: 'Expert guidance for your AI journey',
    description: 'Our AI consulting services provide strategic guidance and technical expertise to help you navigate the complex landscape of artificial intelligence and maximize your AI investments.',
    features: [
      'AI strategy development',
      'Technology assessment',
      'ROI analysis',
      'Implementation roadmap',
      'Training and workshops'
    ]
  }
};

const SolutionPage = () => {
  const { slug } = useParams();
  const solution = solutionData[slug] || solutionData['ai-integration'];

  return (
    <div className="min-h-screen pt-32 pb-20">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-blue-50 to-blue-100 py-20 mb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-bold text-gray-900 mb-4">{solution.title}</h1>
            <p className="text-2xl text-blue-600 mb-6">{solution.subtitle}</p>
            <p className="text-lg text-gray-700 leading-relaxed">{solution.description}</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Features Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Key Features</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {solution.features.map((feature, idx) => (
              <div key={idx} className="flex items-start space-x-3">
                <CheckCircle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                <p className="text-lg text-gray-700">{feature}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Benefits Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Why Choose This Solution?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Proven Results</h3>
                <p className="text-gray-700">Our solutions have helped hundreds of organizations achieve measurable improvements in efficiency and performance.</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Expert Team</h3>
                <p className="text-gray-700">Work with industry-leading AI experts who bring decades of combined experience to your project.</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Scalable Technology</h3>
                <p className="text-gray-700">Our solutions are built to scale with your business, from proof-of-concept to enterprise deployment.</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-blue-600 rounded-lg p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Contact our team to discuss how this solution can transform your business.
          </p>
          <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-6 text-lg">
            Schedule a Consultation <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SolutionPage;