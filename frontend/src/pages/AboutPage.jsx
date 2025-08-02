import React from 'react';
import { Leaf, Heart, Award, Users } from 'lucide-react';

const AboutPage = () => {
  const values = [
    {
      icon: Leaf,
      title: "Sustainable by Design",
      description: "Every product is crafted with organic materials and sustainable practices, ensuring minimal environmental impact while maximizing durability."
    },
    {
      icon: Heart,
      title: "Crafted with Care",
      description: "Each piece is thoughtfully designed and ethically manufactured, reflecting our commitment to quality craftsmanship and fair labor practices."
    },
    {
      icon: Award,
      title: "Built to Last",
      description: "We believe in creating timeless pieces that improve with age, reducing waste and building a lasting relationship between you and your clothing."
    },
    {
      icon: Users,
      title: "Community Focused",
      description: "We're more than a brand - we're a community of outdoor enthusiasts sharing stories, adventures, and a love for the natural world."
    }
  ];

  const team = [
    {
      name: "Sarah Mitchell",
      role: "Founder & Creative Director",
      image: "https://images.unsplash.com/photo-1494790108755-2616b332c73c?w=400&h=400&fit=crop&crop=face",
      bio: "A lifelong outdoor enthusiast with 15 years in sustainable fashion design."
    },
    {
      name: "Marcus Chen",
      role: "Head of Sustainability",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
      bio: "Environmental scientist turned fashion innovator, leading our zero-waste initiatives."
    },
    {
      name: "Emma Rodriguez",
      role: "Community Manager",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face",
      bio: "Connecting our community of adventurers and sharing their incredible stories."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1503435980610-a51f3ddfee50?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHwzfHxmb3Jlc3R8ZW58MHx8fHwxNzU0MTUzNTk4fDA&ixlib=rb-4.1.0&q=85"
            alt="Misty forest aerial view"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-serif text-white mb-6">
            Born from the Wilderness
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Wildwood emerged from a simple belief: that the clothes we wear should reflect our connection to the natural world and the values we hold dear.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg mx-auto text-gray-700">
            <h2 className="text-3xl font-serif text-gray-900 mb-8">Our Story</h2>
            
            <p className="text-lg leading-relaxed mb-6">
              It started with a worn-out flannel shirt on a misty morning in the Pacific Northwest. Sarah Mitchell, our founder, was sitting by a campfire when she realized that her favorite piece of outdoor gear wasn't built for the trail—it was something she'd borrowed from her grandfather's closet decades earlier.
            </p>

            <p className="leading-relaxed mb-6">
              That moment sparked a question: Why couldn't outdoor clothing be both functional and beautiful? Why did we have to choose between technical performance and timeless style? And most importantly, why weren't more brands taking responsibility for their environmental impact?
            </p>

            <p className="leading-relaxed mb-8">
              Wildwood was born from these questions. We set out to create clothing that could transition seamlessly from wilderness adventures to city streets, all while maintaining the highest standards of sustainability and ethical manufacturing.
            </p>

            <blockquote className="text-xl italic text-green-800 border-l-4 border-green-200 pl-6 my-8">
              "We're not just making clothes. We're crafting companions for life's most authentic moments."
            </blockquote>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif text-gray-900 mb-4">Our Values</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Every decision we make is guided by our commitment to sustainability, quality, and community.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <div key={index} className="text-center group">
                  <div className="w-16 h-16 mx-auto mb-6 bg-green-100 rounded-full flex items-center justify-center group-hover:bg-green-200 transition-colors duration-300">
                    <IconComponent className="h-8 w-8 text-green-800" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sustainability Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif text-gray-900 mb-6">
                Sustainability at Our Core
              </h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                We're committed to creating a positive impact on both people and the planet. Every aspect of our business—from material sourcing to packaging—is designed with sustainability in mind.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
                  <p className="text-gray-700">100% organic cotton and sustainable materials</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
                  <p className="text-gray-700">Carbon-neutral shipping and biodegradable packaging</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
                  <p className="text-gray-700">Fair trade manufacturing partnerships</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
                  <p className="text-gray-700">Lifetime repair guarantee on all products</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
                  <p className="text-gray-700">1% of profits donated to wilderness conservation</p>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1446575983799-470c50cfdd25?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzl8MHwxfHNlYXJjaHwyfHx3aWxkZXJuZXNzfGVufDB8fHx8MTc1NDE1MzYwM3ww&ixlib=rb-4.1.0&q=85"
                alt="Mountain lake reflection"
                className="w-full h-48 object-cover rounded-lg"
              />
              <img
                src="https://images.unsplash.com/photo-1526996233918-d7059afc59bf?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzl8MHwxfHNlYXJjaHwxfHx3aWxkZXJuZXNzfGVufDB8fHx8MTc1NDE1MzYwM3ww&ixlib=rb-4.1.0&q=85"
                alt="Rugged landscape"
                className="w-full h-48 object-cover rounded-lg mt-8"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The passionate individuals behind Wildwood, united by our love for the outdoors and commitment to sustainable fashion.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-sm text-center">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-semibold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-green-700 font-medium mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-green-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-serif text-white mb-4">Join the Wildwood Community</h2>
          <p className="text-green-100 mb-8 max-w-2xl mx-auto">
            Become part of a community that values authenticity, sustainability, and the beauty of the natural world.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/shop" 
              className="bg-white text-green-800 hover:bg-gray-100 px-8 py-3 rounded-md font-medium transition-colors duration-300 inline-block"
            >
              Shop Collection
            </a>
            <a 
              href="/journal" 
              className="border-2 border-white text-white hover:bg-white hover:text-green-800 px-8 py-3 rounded-md font-medium transition-colors duration-300 inline-block"
            >
              Read Our Stories
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;