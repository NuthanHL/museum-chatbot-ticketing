import { motion } from 'framer-motion';
import { MapPin, Clock, Phone, Mail, Award, Users, BookOpen } from 'lucide-react';

export default function About() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="container mx-auto px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto"
      >
        <h1 className="text-5xl md:text-6xl font-serif text-maroon mb-4 text-center">
          About Our Museum
        </h1>
        <div className="w-32 h-1 bg-gold mx-auto mb-12" />

        {/* Main Content */}
        <div className="prose prose-lg mx-auto mb-16">
          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-gray-700 text-lg md:text-xl leading-relaxed mb-8 text-center max-w-4xl mx-auto"
          >
            Established in 1978, the South Karnataka Heritage Museum stands as a testament to
            the rich cultural heritage of South India. Located in the heart of Bangalore, our
            museum has been dedicated to preserving, showcasing, and celebrating the art, history,
            and culture of Karnataka and the broader South Indian region.
          </motion.p>

          {/* Stats Section */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {[
              { icon: Award, number: '3,000+', label: 'Artifacts' },
              { icon: Users, number: '50K+', label: 'Visitors/Year' },
              { icon: BookOpen, number: '45+', label: 'Years of History' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-maroon to-maroon-800 text-white p-8 rounded-lg text-center shadow-lg"
              >
                <stat.icon className="w-12 h-12 mx-auto mb-4 text-gold" />
                <div className="text-4xl font-bold mb-2">{stat.number}</div>
                <div className="text-gold-200">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h2 className="text-3xl md:text-4xl font-serif text-maroon mt-12 mb-6 text-center">
              Our Mission
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed mb-8 max-w-3xl mx-auto text-center">
              To inspire curiosity, foster learning, and connect visitors with the diverse cultural
              traditions that have shaped South India over millennia. We believe in making history
              accessible to everyone, from school children to scholars.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h2 className="text-3xl md:text-4xl font-serif text-maroon mt-12 mb-6 text-center">
              Our Collections
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed mb-8 max-w-3xl mx-auto text-center">
              Our museum houses over 3,000 artifacts, including ancient sculptures, traditional
              paintings, archaeological finds, and contemporary art pieces. Each exhibit tells a
              unique story of the people, traditions, and innovations that have defined this region.
            </p>
          </motion.div>

          {/* Image Cards */}
          <div className="grid md:grid-cols-3 gap-8 my-16">
            {[
              {
                title: 'Temple Art',
                description: 'Sacred sculptures and intricate carvings from ancient South Indian temples',
                image: 'https://images.unsplash.com/photo-1585432959449-b1c9c8be469f?w=800&q=80',
              },
              {
                title: 'Folk Traditions',
                description: 'Traditional crafts and artifacts preserving rural South Indian heritage',
                image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80',
              },
              {
                title: 'Royal Collections',
                description: 'Treasures and artifacts from the royal courts of Mysore and Vijayanagara',
                image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80',
              },
            ].map((card, index) => (
              <motion.div
                key={card.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                transition={{ delay: index * 0.2 }}
                className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-maroon/90 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-2xl font-serif text-white mb-2">{card.title}</h3>
                  </div>
                </div>
                <div className="bg-white p-6">
                  <p className="text-gray-600">{card.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Visit Us Section */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h2 className="text-3xl md:text-4xl font-serif text-maroon mt-12 mb-8 text-center">
              Visit Us
            </h2>
            <div className="bg-gradient-to-br from-gold-50 to-gold-100 p-8 rounded-lg border-l-4 border-gold shadow-lg max-w-3xl mx-auto">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-maroon mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-gray-800 font-semibold mb-2">📍 Address:</p>
                    <p className="text-gray-700">
                      South Karnataka Heritage Museum<br />
                      123 Museum Road, Near Cubbon Park<br />
                      Bangalore - 560001, Karnataka, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="w-6 h-6 text-maroon mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-gray-800 font-semibold mb-2">🕐 Opening Hours:</p>
                    <p className="text-gray-700">
                      Tuesday - Sunday: 10:00 AM - 6:00 PM<br />
                      Monday: Closed
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="w-6 h-6 text-maroon mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-gray-800 font-semibold mb-2">📞 Phone:</p>
                    <a
                      href="tel:+918012345678"
                      className="text-teal hover:text-teal-700 transition-colors"
                    >
                      +91-80-1234-5678
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="w-6 h-6 text-maroon mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-gray-800 font-semibold mb-2">📧 Email:</p>
                    <a
                      href="mailto:info@bangaloremuseum.in"
                      className="text-teal hover:text-teal-700 transition-colors"
                    >
                      info@bangaloremuseum.in
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
