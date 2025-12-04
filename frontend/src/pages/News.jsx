import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { newsArticles } from '../data/mockData';
import { Card, CardContent } from '../components/ui/card';

const News = () => {
  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">News & Updates</h1>
          <div className="h-1 w-24 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Stay updated with the latest news, announcements, and insights from Gen AI.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {newsArticles.map((article) => (
            <Card key={article.id} className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <img src={article.image} alt={article.title} className="w-full h-64 object-cover" />
              <CardContent className="p-6">
                <div className="flex items-center space-x-2 mb-3">
                  <span className="text-sm text-blue-600 font-semibold">{article.category}</span>
                  <span className="text-gray-400">•</span>
                  <span className="text-sm text-gray-500">{article.tag}</span>
                  <span className="text-gray-400">•</span>
                  <span className="text-sm text-gray-500">{article.date}</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{article.title}</h3>
                <p className="text-gray-700 mb-4 leading-relaxed">{article.excerpt}</p>
                <Link
                  to={article.link}
                  className="text-blue-600 hover:text-blue-700 font-semibold inline-flex items-center"
                >
                  Read More <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default News;