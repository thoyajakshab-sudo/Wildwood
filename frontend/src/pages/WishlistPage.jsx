import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import ProductCard from '../components/ProductCard';
import { products } from '../data/mock';
import { useToast } from '../hooks/use-toast';

const WishlistPage = () => {
  const { toast } = useToast();
  
  // Mock wishlist items - in real app this would come from context/state management
  const [wishlistItems, setWishlistItems] = useState([1, 2, 4]); // Product IDs
  const [cartItems, setCartItems] = useState([]);

  const wishlistedProducts = products.filter(product => wishlistItems.includes(product.id));

  const handleWishlistToggle = (productId) => {
    setWishlistItems(prev => {
      const isWishlisted = prev.includes(productId);
      if (isWishlisted) {
        const updatedWishlist = prev.filter(id => id !== productId);
        const product = products.find(p => p.id === productId);
        toast({
          title: "Removed from wishlist",
          description: `${product.name} has been removed from your wishlist.`,
        });
        return updatedWishlist;
      }
      return [...prev, productId];
    });
  };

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

    toast({
      title: "Added to cart!",
      description: `${product.name} has been added to your cart.`,
    });
  };

  const handleAddAllToCart = () => {
    wishlistedProducts.forEach(product => {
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
    });

    toast({
      title: "Added to cart!",
      description: `${wishlistedProducts.length} items have been added to your cart.`,
    });
  };

  const clearWishlist = () => {
    setWishlistItems([]);
    toast({
      title: "Wishlist cleared",
      description: "All items have been removed from your wishlist.",
    });
  };

  if (wishlistedProducts.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-3xl font-serif text-gray-900 mb-4">My Wishlist</h1>
            <p className="text-gray-600">Save items for later and never lose track of your favorites</p>
          </div>

          {/* Empty State */}
          <div className="text-center max-w-md mx-auto">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="h-10 w-10 text-gray-400" />
            </div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Your wishlist is empty</h2>
            <p className="text-gray-600 mb-8">
              Browse our collection and save your favorite items to your wishlist for easy shopping later.
            </p>
            <Link to="/shop">
              <Button size="lg" className="bg-green-800 hover:bg-green-900 text-white">
                Start Exploring
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-serif text-gray-900 mb-2">My Wishlist</h1>
            <p className="text-gray-600">
              {wishlistedProducts.length} saved item{wishlistedProducts.length !== 1 ? 's' : ''}
            </p>
          </div>
          
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={clearWishlist}
              className="text-gray-600 border-gray-300 hover:bg-gray-50"
            >
              Clear All
            </Button>
            <Button
              onClick={handleAddAllToCart}
              className="bg-green-800 hover:bg-green-900 text-white"
            >
              <ShoppingBag className="h-4 w-4 mr-2" />
              Add All to Cart
            </Button>
          </div>
        </div>

        {/* Wishlist Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-16">
          {wishlistedProducts.map(product => (
            <div key={product.id} className="relative group">
              <ProductCard
                product={product}
                isWishlisted={true}
                onWishlistToggle={handleWishlistToggle}
                onAddToCart={handleAddToCart}
              />
              
              {/* Remove overlay on hover */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-all duration-300 rounded-lg pointer-events-none" />
            </div>
          ))}
        </div>

        {/* Recently Viewed */}
        <section className="bg-white rounded-lg p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-serif text-gray-900">Recently Viewed</h2>
            <Link to="/shop">
              <Button variant="outline" className="border-green-800 text-green-800 hover:bg-green-50">
                Browse More
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.slice(0, 4).map(product => (
              <div key={product.id} className="group">
                <Link to={`/product/${product.id}`}>
                  <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden mb-3">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <h3 className="font-medium text-gray-900 group-hover:text-green-800 transition-colors line-clamp-2">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 text-sm">${product.price}</p>
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* Wishlist Benefits */}
        <section className="mt-16 bg-green-50 rounded-2xl p-8">
          <div className="text-center max-w-2xl mx-auto">
            <Heart className="h-12 w-12 text-green-800 mx-auto mb-4" />
            <h3 className="text-2xl font-serif text-gray-900 mb-4">Why Use Your Wishlist?</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div>
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Heart className="h-6 w-6 text-green-800" />
                </div>
                <h4 className="font-medium text-gray-900 mb-2">Save Favorites</h4>
                <p className="text-sm text-gray-600">Keep track of items you love for future purchases</p>
              </div>
              <div>
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <ShoppingBag className="h-6 w-6 text-green-800" />
                </div>
                <h4 className="font-medium text-gray-900 mb-2">Easy Shopping</h4>
                <p className="text-sm text-gray-600">Quickly add all saved items to cart when ready</p>
              </div>
              <div>
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-green-800 font-semibold">%</span>
                </div>
                <h4 className="font-medium text-gray-900 mb-2">Price Alerts</h4>
                <p className="text-sm text-gray-600">Get notified when wishlisted items go on sale</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default WishlistPage;