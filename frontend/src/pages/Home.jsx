import React from 'react';
import { Link } from 'react-router-dom';
import { Brain, Server, Rocket, ArrowRight } from 'lucide-react';
import HeroCarousel from '../components/HeroCarousel';
import { mainServices, coreServices, statistics, newsArticles, awards } from '../data/mockData';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';

const iconMap = {
  brain: Brain,
  server: Server,
  rocket: Rocket
};

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Carousel */}
      <HeroCarousel />

      {/* Main Content Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Transformative AI Solutions to Unlock Business Potential
            </h2>
            <div className="h-1 w-24 bg-blue-600 mx-auto"></div>
          </div>

          <div className="prose max-w-4xl mx-auto text-center mb-12">
            <p className="text-lg text-gray-700 leading-relaxed">
              Artificial Intelligence is the driving force for organizations to succeed in today's market. Staying ahead of
              the curve is not just an option, it's a necessity, and we can help. We develop, integrate, and support
              comprehensive AI solutions tailored to your business – all in one place – and we do it exceptionally well.
            </p>
          </div>
        </div>
      </section>

      {/* Technology Driven Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
              Technology Driven. People Powered.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="prose">
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  With cutting-edge expertise in artificial intelligence and machine learning, our extensive experience helps
                  us understand your unique business challenges, drive true digital transformation, and propel you to the
                  forefront of your industry.
                </p>
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  From advanced AI model deployment to comprehensive data science services, our dedicated experts ensure your
                  AI and technology needs are fully met.
                </p>
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  Our people set us apart, but it's our dedication to prioritizing our customers that truly positions us as
                  industry leaders.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  If you're looking to streamline efficiencies, lower costs, enhance employee and customer experience, and
                  leverage AI for productivity, you've come to the right place – trust us for all things AI.
                </p>
              </div>
            </div>
            <div className="bg-gray-200 rounded-lg overflow-hidden shadow-xl">
              <div className="aspect-video bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center">
                <div className="text-white text-center p-8">
                  <Brain className="w-24 h-24 mx-auto mb-4" />
                  <p className="text-xl font-semibold">AI Innovation Video</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              What We Do: Our Areas of Expertise
            </h2>
            <div className="h-1 w-24 bg-blue-600 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {mainServices.map((service) => {
              const IconComponent = iconMap[service.icon];
              return (
                <Card key={service.id} className="hover:shadow-xl transition-shadow duration-300">
                  <CardContent className="p-8">
                    <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mb-6">
                      <IconComponent className="w-8 h-8 text-blue-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                    <p className="text-gray-700 mb-4 leading-relaxed">{service.description}</p>
                    {service.subItems && (
                      <ul className="space-y-2 mb-6">
                        {service.subItems.map((item, idx) => (
                          <li key={idx} className="text-gray-700 flex items-start">
                            <span className="text-blue-600 mr-2">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    <Link to={service.link} className="text-blue-600 hover:text-blue-700 font-semibold inline-flex items-center">
                      Learn More <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Core Services Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-lg text-gray-700 mb-8">
              Partner with us to keep your company adaptive and responsive in today's continuously changing business
              environment — so you can focus on your customers and digital transformation journey.
            </p>
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Learn more about our core solutions:</h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {coreServices.map((service, idx) => (
              <Link
                key={idx}
                to={service.link}
                className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all duration-300 hover:-translate-y-1 text-center"
              >
                <p className="text-gray-800 font-semibold">{service.name}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Exceptional AI Services</h2>
            <div className="h-1 w-24 bg-white mx-auto"></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            {statistics.map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-4xl md:text-5xl font-bold mb-2">{stat.value}</div>
                <div className="text-blue-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-gray-800 to-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Innovation. Transformation. Intelligence. Vision.</h2>
          <p className="text-xl mb-8">Get Ready. Get Set. Go.</p>
          <Link to="/about/company">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg">
              About Gen AI
            </Button>
          </Link>
        </div>
      </section>

      {/* Awards Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Industry Recognition</h2>
            <div className="h-1 w-24 bg-blue-600 mx-auto mb-6"></div>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Receiving industry awards and accolades is a testament to our dedication and excellence in artificial
              intelligence. It reflects our commitment to delivering exceptional AI solutions, services, and experiences.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {awards.map((award) => (
              <div key={award.id} className="flex items-center justify-center">
                <img
                  src={award.image}
                  alt={award.alt}
                  className="w-32 h-32 object-contain grayscale hover:grayscale-0 transition-all duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">News & Insights</h2>
            <div className="h-1 w-24 bg-blue-600 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {newsArticles.slice(0, 3).map((article) => (
              <Card key={article.id} className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <img src={article.image} alt={article.title} className="w-full h-48 object-cover" />
                <CardContent className="p-6">
                  <div className="flex items-center space-x-2 mb-3">
                    <span className="text-sm text-blue-600 font-semibold">{article.category}</span>
                    <span className="text-gray-400">•</span>
                    <span className="text-sm text-gray-500">{article.tag}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">{article.title}</h3>
                  <p className="text-gray-700 mb-4 line-clamp-3">{article.excerpt}</p>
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
      </section>
    </div>
  );
};

export default Home;