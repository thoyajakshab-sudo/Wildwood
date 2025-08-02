import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block mb-6">
              <div className="text-2xl font-serif text-white">
                Wildwood
              </div>
              <div className="text-xs text-gray-400 -mt-1 tracking-widest">
                WORN BY THE WILD
              </div>
            </Link>
            <p className="text-gray-300 text-sm leading-relaxed mb-6">
              Crafting sustainable outdoor apparel for those who find solace in nature's embrace and beauty in life's simple moments.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="p-2 bg-gray-800 hover:bg-green-700 rounded-full transition-colors duration-300 group"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4 group-hover:scale-110 transition-transform" />
              </a>
              <a 
                href="#" 
                className="p-2 bg-gray-800 hover:bg-green-700 rounded-full transition-colors duration-300 group"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4 group-hover:scale-110 transition-transform" />
              </a>
              <a 
                href="#" 
                className="p-2 bg-gray-800 hover:bg-green-700 rounded-full transition-colors duration-300 group"
                aria-label="Twitter"
              >
                <Twitter className="h-4 w-4 group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Shop</h3>
            <ul className="space-y-4">
              <li>
                <Link to="/shop" className="text-gray-300 hover:text-green-400 text-sm transition-colors duration-200">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/shop?category=outerwear" className="text-gray-300 hover:text-green-400 text-sm transition-colors duration-200">
                  Outerwear
                </Link>
              </li>
              <li>
                <Link to="/shop?category=shirts" className="text-gray-300 hover:text-green-400 text-sm transition-colors duration-200">
                  Shirts & Tees
                </Link>
              </li>
              <li>
                <Link to="/shop?category=bottoms" className="text-gray-300 hover:text-green-400 text-sm transition-colors duration-200">
                  Bottoms
                </Link>
              </li>
              <li>
                <Link to="/shop?category=accessories" className="text-gray-300 hover:text-green-400 text-sm transition-colors duration-200">
                  Accessories
                </Link>
              </li>
              <li>
                <Link to="/shop?filter=new" className="text-gray-300 hover:text-green-400 text-sm transition-colors duration-200">
                  New Arrivals
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Company</h3>
            <ul className="space-y-4">
              <li>
                <Link to="/about" className="text-gray-300 hover:text-green-400 text-sm transition-colors duration-200">
                  Our Story
                </Link>
              </li>
              <li>
                <Link to="/journal" className="text-gray-300 hover:text-green-400 text-sm transition-colors duration-200">
                  Journal
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-green-400 text-sm transition-colors duration-200">
                  Contact Us
                </Link>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-green-400 text-sm transition-colors duration-200">
                  Sustainability
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-green-400 text-sm transition-colors duration-200">
                  Size Guide
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-green-400 text-sm transition-colors duration-200">
                  Care Instructions
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Get in Touch</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Mail className="h-5 w-5 text-green-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-300">
                    hello@wildwood.com
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Phone className="h-5 w-5 text-green-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-300">
                    1-800-WILDWOOD
                  </p>
                  <p className="text-xs text-gray-400">
                    Mon-Fri 9AM-6PM PST
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-green-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-300">
                    Portland, Oregon
                  </p>
                  <p className="text-xs text-gray-400">
                    Where the wild things are
                  </p>
                </div>
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="mt-8">
              <h4 className="text-sm font-semibold mb-3">Stay Wild</h4>
              <form className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 bg-gray-800 border border-gray-700 rounded-l-md px-3 py-2 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                />
                <button
                  type="submit"
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-r-md text-sm font-medium transition-colors duration-200"
                >
                  Join
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6">
              <p className="text-sm text-gray-400">
                © {currentYear} Wildwood. All rights reserved.
              </p>
              <div className="flex space-x-6">
                <a href="#" className="text-sm text-gray-400 hover:text-green-400 transition-colors duration-200">
                  Privacy Policy
                </a>
                <a href="#" className="text-sm text-gray-400 hover:text-green-400 transition-colors duration-200">
                  Terms of Service
                </a>
                <a href="#" className="text-sm text-gray-400 hover:text-green-400 transition-colors duration-200">
                  Shipping & Returns
                </a>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-400">Made with</span>
              <span className="text-green-400">💚</span>
              <span className="text-sm text-gray-400">in the Pacific Northwest</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;