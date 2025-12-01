import { motion } from 'framer-motion';
import { Eye } from 'lucide-react';

export default function Exhibits() {
  const exhibits = [
    {
      id: 1,
      title: 'Ancient Hoysala Sculptures',
      description:
        'Exquisite stone carvings from the Hoysala Empire (10th-14th century), showcasing intricate details and religious motifs.',
      image: 'https://images.unsplash.com/photo-1585432959449-b1c9c8be469f?w=800&q=80',
      icon: '🏛️',
    },
    {
      id: 2,
      title: 'Mysore Paintings Collection',
      description:
        'Traditional Mysore paintings featuring gold leaf work and vibrant colors, depicting Hindu mythology and royal court scenes.',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80',
      icon: '🎨',
    },
    {
      id: 3,
      title: 'Vijayanagara Artifacts',
      description:
        'Archaeological finds from the Vijayanagara Empire, including coins, pottery, and architectural fragments.',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80',
      icon: '🏺',
    },
    {
      id: 4,
      title: 'Traditional Textiles',
      description:
        'A stunning collection of South Indian textiles including Kanchipuram silks, Mysore silk sarees, and traditional handloom fabrics.',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80',
      icon: '🧵',
    },
    {
      id: 5,
      title: 'Bronze Age Relics',
      description:
        'Ancient bronze artifacts from South Indian civilizations, including ritual objects and everyday items.',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80',
      icon: '⚱️',
    },
    {
      id: 6,
      title: 'Contemporary South Indian Art',
      description:
        'Modern artworks by contemporary South Indian artists exploring themes of tradition, identity, and change.',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80',
      icon: '🖼️',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <div className="container mx-auto px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h1 className="text-5xl md:text-6xl font-serif text-maroon mb-4">Our Exhibits</h1>
        <div className="w-32 h-1 bg-gold mx-auto mb-6" />
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Discover our curated collection of South Indian art, history, and culture
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {exhibits.map((exhibit) => (
          <motion.div
            key={exhibit.id}
            variants={itemVariants}
            className="group relative bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
          >
            {/* Image Container */}
            <div className="relative h-64 overflow-hidden">
              <img
                src={exhibit.image}
                alt={exhibit.title}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-maroon/80 via-maroon/20 to-transparent" />
              
              {/* Icon Badge */}
              <div className="absolute top-4 left-4 text-4xl bg-white/20 backdrop-blur-sm rounded-full w-16 h-16 flex items-center justify-center">
                {exhibit.icon}
              </div>

              {/* View Details Overlay */}
              <div className="absolute inset-0 bg-maroon/0 group-hover:bg-maroon/80 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                <div className="text-white text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <Eye className="w-12 h-12 mx-auto mb-2" />
                  <p className="font-semibold">View Details</p>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <h3 className="text-xl font-serif text-maroon mb-3 font-bold">{exhibit.title}</h3>
              <p className="text-gray-600 leading-relaxed">{exhibit.description}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
