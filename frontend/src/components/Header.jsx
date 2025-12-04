import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Search } from 'lucide-react';
import { companyName, solutions, insights, about } from '../data/mockData';
import { Button } from './ui/button';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDropdown = (menu) => {
    setOpenDropdown(openDropdown === menu ? null : menu);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md' : 'bg-white/95'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="text-2xl font-bold text-blue-600">{companyName}</div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {/* Solutions Dropdown */}
            <div className="relative group">
              <button
                className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 transition-colors py-2"
                onMouseEnter={() => setOpenDropdown('solutions')}
              >
                <span className="font-medium">Solutions</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              {openDropdown === 'solutions' && (
                <div
                  className="absolute top-full left-0 mt-2 w-64 bg-white shadow-lg rounded-lg py-2 border border-gray-100"
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  {solutions.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/partners"
              className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
            >
              Partners
            </Link>

            {/* Insights Dropdown */}
            <div className="relative group">
              <button
                className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 transition-colors py-2"
                onMouseEnter={() => setOpenDropdown('insights')}
              >
                <span className="font-medium">Insights</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              {openDropdown === 'insights' && (
                <div
                  className="absolute top-full left-0 mt-2 w-48 bg-white shadow-lg rounded-lg py-2 border border-gray-100"
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  {insights.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* About Dropdown */}
            <div className="relative group">
              <button
                className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 transition-colors py-2"
                onMouseEnter={() => setOpenDropdown('about')}
              >
                <span className="font-medium">About</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              {openDropdown === 'about' && (
                <div
                  className="absolute top-full left-0 mt-2 w-56 bg-white shadow-lg rounded-lg py-2 border border-gray-100"
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  {about.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/contact"
              className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
            >
              Contact Us
            </Link>
          </nav>

          {/* Search and Mobile Menu Button */}
          <div className="flex items-center space-x-4">
            <button className="text-gray-600 hover:text-blue-600 transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button
              className="lg:hidden text-gray-600 hover:text-blue-600 transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200">
          <div className="px-4 py-4 space-y-4">
            <div>
              <button
                className="flex items-center justify-between w-full text-gray-700 font-medium py-2"
                onClick={() => toggleDropdown('mobile-solutions')}
              >
                Solutions
                <ChevronDown className="w-4 h-4" />
              </button>
              {openDropdown === 'mobile-solutions' && (
                <div className="pl-4 space-y-2 mt-2">
                  {solutions.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className="block py-2 text-sm text-gray-600 hover:text-blue-600"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <Link
              to="/partners"
              className="block text-gray-700 font-medium py-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Partners
            </Link>
            <div>
              <button
                className="flex items-center justify-between w-full text-gray-700 font-medium py-2"
                onClick={() => toggleDropdown('mobile-insights')}
              >
                Insights
                <ChevronDown className="w-4 h-4" />
              </button>
              {openDropdown === 'mobile-insights' && (
                <div className="pl-4 space-y-2 mt-2">
                  {insights.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className="block py-2 text-sm text-gray-600 hover:text-blue-600"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <div>
              <button
                className="flex items-center justify-between w-full text-gray-700 font-medium py-2"
                onClick={() => toggleDropdown('mobile-about')}
              >
                About
                <ChevronDown className="w-4 h-4" />
              </button>
              {openDropdown === 'mobile-about' && (
                <div className="pl-4 space-y-2 mt-2">
                  {about.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className="block py-2 text-sm text-gray-600 hover:text-blue-600"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <Link
              to="/contact"
              className="block text-gray-700 font-medium py-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;