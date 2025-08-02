import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, Shield, Truck } from 'lucide-react';
import { Button } from '../components/ui/button';
import HeroSection from '../components/HeroSection';
import ProductCard from '../components/ProductCard';
import { products, collections, journalPosts, testimonials } from '../data/mock';

const HomePage = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);

  useEffect(() => {
    // Filter products for different sections
    setFeaturedProducts(products.filter(p => p.isFeatured).slice(0, 4));
    setNewArrivals(products.filter(p => p.isNew).slice(0, 6));
  }, []);

  const handleAddToCart = (product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const handleWishlistToggle = (productId) => {
    setWishlistItems(prev => {
      const isWishlisted = prev.includes(productId);
      if (isWishlisted) {
        return prev.filter(id => id !== productId);
      }
      return [...prev, productId];
    });
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection />

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center group cursor-pointer">
              <div className="w-16 h-16 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center group-hover:bg-green-200 transition-colors duration-300">
                <Leaf className="h-8 w-8 text-green-800" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Sustainable Materials</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Crafted from 100% organic cotton and sustainably sourced materials for minimal environmental impact.
              </p>
            </div>
            
            <div className="text-center group cursor-pointer">
              <div className="w-16 h-16 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center group-hover:bg-green-200 transition-colors duration-300">
                <Shield className="h-8 w-8 text-green-800" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Built to Last</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Designed for durability with reinforced construction and timeless style that improves with age.
              </p>
            </div>
            
            <div className="text-center group cursor-pointer">
              <div className="w-16 h-16 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center group-hover:bg-green-200 transition-colors duration-300">
                <Truck className="h-8 w-8 text-green-800" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Carbon Neutral Shipping</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Free carbon-neutral shipping on all orders with biodegradable packaging materials.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif text-gray-900 mb-4">Featured Collection</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Curated essentials for the wild at heart. Each piece tells a story of craftsmanship and connection to nature.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {featuredProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={wishlistItems.includes(product.id)}
                onWishlistToggle={handleWishlistToggle}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>

          <div className="text-center">
            <Link to="/shop">
              <Button size="lg" className="bg-green-800 hover:bg-green-900 text-white">
                View All Products
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* New Arrivals Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif text-gray-900 mb-4">New Arrivals</h2>
              <p className="text-lg text-gray-600">
                Fresh pieces for your next adventure
              </p>
            </div>
            <Link to="/shop?filter=new">
              <Button variant="outline" className="hidden md:flex border-green-800 text-green-800 hover:bg-green-800 hover:text-white">
                See All New
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {newArrivals.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={wishlistItems.includes(product.id)}
                onWishlistToggle={handleWishlistToggle}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-3xl md:text-4xl font-serif text-gray-900 mb-6">
                Born from the Wilderness
              </h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Wildwood emerged from a simple belief: that the clothes we wear should reflect our connection to the natural world. Each piece is designed for those who find solace in nature's embrace.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                From sunrise hikes to campfire evenings, our garments are companions in life's most authentic moments. We craft with intention, using only sustainable materials and ethical practices.
              </p>
              <Link to="/about">
                <Button size="lg" variant="outline" className="border-green-800 text-green-800 hover:bg-green-800 hover:text-white">
                  Our Story
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
            
            <div className="order-1 lg:order-2">
              <img
                src="https://images.unsplash.com/photo-1446575983799-470c50cfdd25?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzl8MHwxfHNlYXJjaHwyfHx3aWxkZXJuZXNzfGVufDB8fHx8MTc1NDE1MzYwM3ww&ixlib=rb-4.1.0&q=85"
                alt="Mountain lake wilderness scene"
                className="w-full h-[500px] object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif text-gray-900 mb-4">What Our Community Says</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Stories from fellow adventurers who have made Wildwood part of their journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map(testimonial => (
              <div key={testimonial.id} className="bg-white p-6 rounded-lg shadow-sm">
                <div className="flex items-center mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.location}</p>
                  </div>
                </div>
                <p className="text-gray-700 italic leading-relaxed">"{testimonial.text}"</p>
                <div className="flex items-center mt-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-sm">★</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-serif text-white mb-4">Stay Wild</h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Join our community for early access to new collections, trail stories, and sustainable living tips.
          </p>
          
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-md border-0 text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-green-500 focus:outline-none"
            />
            <Button type="submit" className="bg-green-600 hover:bg-green-700 text-white px-8">
              Subscribe
            </Button>
          </form>
          
          <p className="text-xs text-gray-400 mt-4">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </div>
      </section>
    </div>
  );
};

export default HomePage;