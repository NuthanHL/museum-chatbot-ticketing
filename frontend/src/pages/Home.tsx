import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowDown, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Home() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div>
      {/* Enhanced Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background with gradient overlay */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-maroon via-maroon-800 to-teal-900"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1920&q=80')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed',
            transform: `translateY(${scrollY * 0.5}px)`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-maroon/90 via-maroon/80 to-teal-900/90" />
        </div>

        {/* Hero Content */}
        <motion.div
          className="relative z-10 container mx-auto px-4 text-center text-white"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} className="mb-4">
            <Sparkles className="w-16 h-16 text-gold mx-auto mb-4 animate-bounce-subtle" />
          </motion.div>
          
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-6 leading-tight"
          >
            Welcome to South Karnataka
            <br />
            <span className="text-gold">Heritage Museum</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-xl md:text-2xl lg:text-3xl mb-4 text-gold-200 font-light"
          >
            Explore the Heritage of South India
          </motion.p>
          
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl mb-8 text-gray-200 max-w-2xl mx-auto"
          >
            From Ancient Temples to Modern Art
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link
              to="/booking"
              className="inline-block bg-gold text-maroon px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gold-600 transition-all transform hover:scale-105 shadow-2xl hover:shadow-gold/50"
            >
              Start Booking →
            </Link>
            <Link
              to="/exhibits"
              className="inline-block bg-transparent border-2 border-gold text-gold px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gold hover:text-maroon transition-all transform hover:scale-105"
            >
              Discover Our Museum
            </Link>
          </motion.div>

          {/* Scroll Down Indicator */}
          <motion.div
            variants={itemVariants}
            className="mt-16 animate-bounce-subtle"
          >
            <ArrowDown className="w-8 h-8 mx-auto text-gold" />
          </motion.div>
        </motion.div>
      </section>

      {/* Intro Section with History */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif text-maroon mb-6">
              Our History
            </h2>
            <div className="w-24 h-1 bg-gold mx-auto mb-6" />
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed max-w-4xl mx-auto">
              Founded in 1978, the South Karnataka Heritage Museum celebrates the diverse art
              and culture of Southern India. It houses over 3,000 artifacts ranging from Chola
              bronze sculptures to Mysore paintings. Each exhibit tells the story of
              centuries-old craftsmanship and devotion.
            </p>
          </motion.div>

          {/* Image Cards */}
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Temple Art',
                description: 'Sacred sculptures and carvings from ancient South Indian temples',
                image: 'https://images.unsplash.com/photo-1585432959449-b1c9c8be469f?w=800&q=80',
                icon: '🕉️',
              },
              {
                title: 'Folk Traditions',
                description: 'Traditional crafts and artifacts from rural South India',
                image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80',
                icon: '🎭',
              },
              {
                title: 'Royal Collections',
                description: 'Treasures from the royal courts of Mysore and Vijayanagara',
                image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80',
                icon: '👑',
              },
            ].map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-maroon/80 to-transparent" />
                  <div className="absolute bottom-4 left-4 text-4xl">{card.icon}</div>
                </div>
                <div className="bg-white p-6">
                  <h3 className="text-2xl font-serif text-maroon mb-2">{card.title}</h3>
                  <p className="text-gray-600">{card.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Collections Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-serif text-maroon mb-4">
              Explore Our Collections
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Step into a world of history, art, and culture. Our museum showcases fascinating
              exhibits from ancient South Indian civilizations, traditional arts, and
              contemporary works.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: '🎨',
                title: 'Art Gallery',
                description: 'Explore stunning paintings and sculptures from renowned artists.',
              },
              {
                icon: '🏺',
                title: 'Archaeology',
                description: 'Discover ancient artifacts and relics from South Indian history.',
              },
              {
                icon: '📜',
                title: 'Heritage',
                description: 'Learn about the rich cultural heritage of Karnataka and beyond.',
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-all"
              >
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-serif text-maroon mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-teal via-teal-600 to-teal-800 text-white py-20 px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="container mx-auto text-center max-w-4xl"
        >
          <h2 className="text-4xl md:text-5xl font-serif mb-6">Ready to Visit?</h2>
          <p className="text-xl md:text-2xl mb-8 text-gray-100">
            Book your tickets now and experience history come alive!
          </p>
          <Link
            to="/tickets"
            className="inline-block bg-gold text-maroon px-10 py-5 rounded-lg text-xl font-semibold hover:bg-gold-600 transition-all transform hover:scale-105 shadow-2xl"
          >
            View Ticket Options
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
