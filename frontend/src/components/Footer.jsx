import React from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Twitter, Facebook, Youtube } from 'lucide-react';
import { companyName } from '../data/mockData';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-white text-xl font-bold mb-4">{companyName}</h3>
            <p className="text-sm mb-4">
              Transforming businesses through cutting-edge AI solutions and innovative technology.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-blue-400 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="text-white font-semibold mb-4">Solutions</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/solutions/ai-integration" className="text-sm hover:text-blue-400 transition-colors">
                  AI Solutions & Integration
                </Link>
              </li>
              <li>
                <Link to="/solutions/machine-learning" className="text-sm hover:text-blue-400 transition-colors">
                  Machine Learning Platform
                </Link>
              </li>
              <li>
                <Link to="/solutions/nlp" className="text-sm hover:text-blue-400 transition-colors">
                  Natural Language Processing
                </Link>
              </li>
              <li>
                <Link to="/solutions/computer-vision" className="text-sm hover:text-blue-400 transition-colors">
                  Computer Vision Services
                </Link>
              </li>
              <li>
                <Link to="/solutions/ai-consulting" className="text-sm hover:text-blue-400 transition-colors">
                  AI Consulting
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/about/company" className="text-sm hover:text-blue-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/about/leadership" className="text-sm hover:text-blue-400 transition-colors">
                  Leadership
                </Link>
              </li>
              <li>
                <Link to="/about/ethics" className="text-sm hover:text-blue-400 transition-colors">
                  AI Ethics & Responsibility
                </Link>
              </li>
              <li>
                <Link to="/about/careers" className="text-sm hover:text-blue-400 transition-colors">
                  Careers
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm hover:text-blue-400 transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/insights/resources" className="text-sm hover:text-blue-400 transition-colors">
                  Resources
                </Link>
              </li>
              <li>
                <Link to="/insights/news" className="text-sm hover:text-blue-400 transition-colors">
                  News
                </Link>
              </li>
              <li>
                <Link to="/insights/events" className="text-sm hover:text-blue-400 transition-colors">
                  Events
                </Link>
              </li>
              <li>
                <Link to="/partners" className="text-sm hover:text-blue-400 transition-colors">
                  Partners
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-400">
            © 2025 {companyName}. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/privacy" className="text-sm text-gray-400 hover:text-blue-400 transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-sm text-gray-400 hover:text-blue-400 transition-colors">
              Terms of Service
            </Link>
            <Link to="/cookies" className="text-sm text-gray-400 hover:text-blue-400 transition-colors">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;