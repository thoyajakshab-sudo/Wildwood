import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, Clock, User, ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { journalPosts } from '../data/mock';

const JournalPage = () => {
  const { id } = useParams();
  const [posts, setPosts] = useState([]);
  const [selectedPost, setSelectedPost] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    if (id) {
      // Single post view
      const post = journalPosts.find(p => p.id === parseInt(id));
      setSelectedPost(post);
    } else {
      // All posts view
      setPosts(journalPosts);
    }
  }, [id]);

  const categories = ['all', 'lifestyle', 'sustainability', 'community'];

  const filteredPosts = selectedCategory === 'all' 
    ? posts 
    : posts.filter(post => post.category.toLowerCase() === selectedCategory);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (selectedPost) {
    // Single post view
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Hero Image */}
        <div className="relative h-[60vh] overflow-hidden">
          <img
            src={selectedPost.image}
            alt={selectedPost.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/30"></div>
          
          {/* Back button */}
          <Link 
            to="/journal"
            className="absolute top-8 left-8 z-10"
          >
            <Button variant="outline" className="bg-white/90 backdrop-blur-sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Journal
            </Button>
          </Link>
        </div>

        {/* Article Content */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="bg-white rounded-lg p-8 -mt-32 relative z-10 shadow-xl">
            {/* Article Header */}
            <header className="mb-8">
              <Badge className="mb-4 bg-green-100 text-green-800">
                {selectedPost.category}
              </Badge>
              
              <h1 className="text-3xl md:text-4xl font-serif text-gray-900 mb-4 leading-tight">
                {selectedPost.title}
              </h1>
              
              <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                {selectedPost.excerpt}
              </p>

              {/* Meta Information */}
              <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500 border-t border-b py-4">
                <div className="flex items-center">
                  <User className="h-4 w-4 mr-2" />
                  {selectedPost.author}
                </div>
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 mr-2" />
                  {formatDate(selectedPost.date)}
                </div>
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-2" />
                  {selectedPost.readTime}
                </div>
              </div>
            </header>

            {/* Article Body */}
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 leading-relaxed mb-6">
                {selectedPost.content}
              </p>
              
              <p className="text-gray-700 leading-relaxed mb-6">
                The morning mist clung to the valley as I made my way down the familiar trail. Each step reminded me why we started Wildwood - not just to create clothing, but to foster a deeper connection between people and the natural world that sustains us all.
              </p>

              <p className="text-gray-700 leading-relaxed mb-6">
                In our rush to stay connected digitally, we often lose touch with the rhythms that have guided humanity for millennia. The slow rise of the sun, the gradual change of seasons, the patient growth of trees - these are the timekeepers that our souls recognize, even when our minds are elsewhere.
              </p>

              <blockquote className="text-xl italic text-green-800 border-l-4 border-green-200 pl-6 my-8">
                "In every walk with nature, one receives far more than they seek. The wilderness doesn't just change how we dress - it changes how we see."
              </blockquote>

              <p className="text-gray-700 leading-relaxed mb-6">
                This philosophy influences every piece we create at Wildwood. Our Forest Canvas Jacket wasn't designed in a boardroom - it was conceived on a three-day hiking trip through the Cascades, where we learned what outdoor clothing truly needs to accomplish.
              </p>

              <p className="text-gray-700 leading-relaxed mb-6">
                The result is clothing that doesn't just perform in the outdoors - it carries the essence of those wild places with you, wherever life takes you. Whether you're navigating city streets or mountain trails, you're wearing a reminder of what matters most.
              </p>
            </div>

            {/* Share & Tags */}
            <footer className="mt-12 pt-8 border-t">
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline">outdoor lifestyle</Badge>
                <Badge variant="outline">slow living</Badge>
                <Badge variant="outline">mindfulness</Badge>
                <Badge variant="outline">wilderness</Badge>
                <Badge variant="outline">connection</Badge>
              </div>
            </footer>
          </div>
        </div>

        {/* Related Articles */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-serif text-gray-900 mb-8">Related Stories</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {journalPosts.filter(p => p.id !== selectedPost.id).slice(0, 2).map(post => (
                <Link key={post.id} to={`/journal/${post.id}`} className="group">
                  <article className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
                    <div className="aspect-[16/9] overflow-hidden">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-6">
                      <Badge className="mb-3 bg-green-100 text-green-800">
                        {post.category}
                      </Badge>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-green-800 transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-gray-600 mb-4 line-clamp-2">{post.excerpt}</p>
                      <div className="flex items-center text-sm text-gray-500">
                        <span>{formatDate(post.date)}</span>
                        <span className="mx-2">•</span>
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }

  // Journal listing view
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="py-16 bg-white border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-serif text-gray-900 mb-6">
            Wildwood Journal
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Stories from the wilderness, insights on sustainable living, and adventures from our community of outdoor enthusiasts.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-green-800 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-green-100 hover:text-green-800'
                }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Article */}
      {filteredPosts.length > 0 && (
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link to={`/journal/${filteredPosts[0].id}`} className="group">
              <article className="relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  <div className="aspect-[4/3] lg:aspect-auto">
                    <img
                      src={filteredPosts[0].image}
                      alt={filteredPosts[0].title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-8 lg:p-12 flex flex-col justify-center">
                    <Badge className="mb-4 bg-green-100 text-green-800 w-fit">
                      Featured • {filteredPosts[0].category}
                    </Badge>
                    <h2 className="text-2xl md:text-3xl font-serif text-gray-900 mb-4 group-hover:text-green-800 transition-colors">
                      {filteredPosts[0].title}
                    </h2>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {filteredPosts[0].excerpt}
                    </p>
                    <div className="flex items-center text-sm text-gray-500 mb-6">
                      <span>{filteredPosts[0].author}</span>
                      <span className="mx-2">•</span>
                      <span>{formatDate(filteredPosts[0].date)}</span>
                      <span className="mx-2">•</span>
                      <span>{filteredPosts[0].readTime}</span>
                    </div>
                    <Button className="bg-green-800 hover:bg-green-900 text-white w-fit">
                      Read Article
                    </Button>
                  </div>
                </div>
              </article>
            </Link>
          </div>
        </section>
      )}

      {/* Article Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.slice(1).map(post => (
              <Link key={post.id} to={`/journal/${post.id}`} className="group">
                <article className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
                  <div className="aspect-[16/9] overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <Badge className="mb-3 bg-green-100 text-green-800">
                      {post.category}
                    </Badge>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-green-800 transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>
                    <div className="flex items-center text-sm text-gray-500">
                      <span>{post.author}</span>
                      <span className="mx-2">•</span>
                      <span>{formatDate(post.date)}</span>
                      <span className="mx-2">•</span>
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 bg-green-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-serif text-white mb-4">Stay Connected</h2>
          <p className="text-green-100 mb-8 max-w-2xl mx-auto">
            Get the latest stories, adventure tips, and sustainable living insights delivered to your inbox.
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

export default JournalPage;