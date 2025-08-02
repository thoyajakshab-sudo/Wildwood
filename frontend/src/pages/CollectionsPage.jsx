import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import ProductCard from '../components/ProductCard';
import { collections, products } from '../data/mock';

const CollectionsPage = () => {
  const { id } = useParams();
  const [selectedCollection, setSelectedCollection] = useState(null);
  const [wishlistItems, setWishlistItems] = useState([]);
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    if (id) {
      const collection = collections.find(c => c.id === parseInt(id));
      setSelectedCollection(collection);
    }
  }, [id]);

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

  if (selectedCollection) {
    // Single collection view
    return (
      <div className="min-h-screen">
        {/* Collection Hero */}
        <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <img
              src={selectedCollection.image}
              alt={selectedCollection.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40"></div>
          </div>
          
          <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
            <h1 className="text-4xl md:text-6xl font-serif text-white mb-4">
              {selectedCollection.name}
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
              {selectedCollection.description}
            </p>
          </div>
        </section>

        {/* Products Grid */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                  {selectedCollection.products.length} Products
                </h2>
                <p className="text-gray-600">
                  Discover the full {selectedCollection.name.toLowerCase()} collection
                </p>
              </div>
              <Link to="/shop">
                <Button variant="outline" className="border-green-800 text-green-800 hover:bg-green-800 hover:text-white">
                  View All Products
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>

            {selectedCollection.products.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {selectedCollection.products.map(product => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    isWishlisted={wishlistItems.includes(product.id)}
                    onWishlistToggle={handleWishlistToggle}
                    onAddToCart={handleAddToCart}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <h3 className="text-lg font-medium text-gray-900 mb-2">Coming Soon</h3>
                <p className="text-gray-600 mb-6">This collection is currently being curated. Check back soon!</p>
                <Link to="/shop">
                  <Button>Browse All Products</Button>
                </Link>
              </div>
            )}
          </div>
        </section>
      </div>
    );
  }

  // All collections view
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="py-20 bg-white border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-serif text-gray-900 mb-6">
            Our Collections
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Thoughtfully curated collections for every adventure. From wilderness expeditions to urban exploration, find pieces that reflect your connection to the natural world.
          </p>
        </div>
      </section>

      {/* Collections Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {collections.map((collection, index) => (
              <div key={collection.id} className={`group ${index === 0 ? 'lg:col-span-2' : ''}`}>
                <Link to={`/collections/${collection.id}`}>
                  <article className={`relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-xl transition-all duration-500 group-hover:-translate-y-1 ${
                    index === 0 ? 'h-96' : 'h-80'
                  }`}>
                    <div className="absolute inset-0">
                      <img
                        src={collection.image}
                        alt={collection.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                    </div>
                    
                    <div className="relative z-10 h-full flex flex-col justify-end p-8">
                      <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                        <h2 className={`font-serif text-white mb-2 ${
                          index === 0 ? 'text-3xl md:text-4xl' : 'text-2xl md:text-3xl'
                        }`}>
                          {collection.name}
                        </h2>
                        <p className="text-white/90 mb-4 leading-relaxed">
                          {collection.description}
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="text-white/80 text-sm">
                            {collection.products.length} products
                          </span>
                          <div className="flex items-center text-white group-hover:text-green-300 transition-colors">
                            <span className="text-sm font-medium mr-2">Explore Collection</span>
                            <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-green-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </article>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products from All Collections */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif text-gray-900 mb-4">
              Collection Highlights
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              A selection of our most loved pieces across all collections
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.filter(p => p.isFeatured).slice(0, 4).map(product => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={wishlistItems.includes(product.id)}
                onWishlistToggle={handleWishlistToggle}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/shop">
              <Button size="lg" className="bg-green-800 hover:bg-green-900 text-white">
                View All Products
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-serif text-white mb-4">New Collection Alerts</h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Be the first to know when we launch new collections and seasonal pieces.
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
        </div>
      </section>
    </div>
  );
};

export default CollectionsPage;