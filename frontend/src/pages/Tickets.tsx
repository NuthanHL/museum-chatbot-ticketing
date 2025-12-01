import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getTickets } from '../lib/api';
import { User, Baby, GraduationCap, UserCircle, Users } from 'lucide-react';

interface TicketType {
  id: string;
  slug: string;
  title: string;
  description: string;
  price: number;
  maxPerSlot: number;
}

const ticketIcons: Record<string, any> = {
  adult: User,
  child: Baby,
  student: GraduationCap,
  senior: UserCircle,
  family: Users,
};

export default function Tickets() {
  const [tickets, setTickets] = useState<TicketType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTickets();
  }, []);

  const loadTickets = async () => {
    try {
      const response = await getTickets();
      setTickets(response.data);
    } catch (error) {
      console.error('Failed to load tickets:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-maroon"></div>
        <p className="text-xl mt-4">Loading tickets...</p>
      </div>
    );
  }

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
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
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
        <h1 className="text-5xl md:text-6xl font-serif text-maroon mb-4">Ticket Options</h1>
        <div className="w-32 h-1 bg-gold mx-auto mb-6" />
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
          Choose the ticket type that best suits your visit
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-12"
      >
        {tickets.map((ticket) => {
          const IconComponent = ticketIcons[ticket.slug] || User;
          return (
            <motion.div
              key={ticket.id}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
              className="group relative bg-white rounded-lg shadow-lg p-8 border-2 border-maroon hover:border-gold transition-all duration-300"
            >
              {/* Icon */}
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-maroon to-maroon-700 rounded-full flex items-center justify-center text-white group-hover:from-gold group-hover:to-gold-600 transition-all duration-300">
                  <IconComponent size={40} />
                </div>
              </div>

              {/* Content */}
              <h3 className="text-2xl font-serif text-maroon mb-3 text-center font-bold">
                {ticket.title}
              </h3>
              <p className="text-gray-600 mb-6 text-center min-h-[60px]">{ticket.description}</p>

              {/* Price */}
              <div className="flex items-baseline justify-center mb-6">
                <span className="text-5xl font-bold text-teal">₹{ticket.price}</span>
                <span className="text-gray-500 ml-2 text-sm">per ticket</span>
              </div>

              {/* CTA Button */}
              <Link
                to="/booking"
                state={{ ticketTypeId: ticket.id }}
                className="block w-full bg-maroon text-white text-center py-4 rounded-lg hover:bg-maroon-700 transition-all font-semibold transform group-hover:shadow-lg"
              >
                Book Now
              </Link>

              {/* Hover Glow Effect */}
              <div className="absolute inset-0 rounded-lg bg-gold opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none" />
            </motion.div>
          );
        })}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
        className="text-center"
      >
        <Link
          to="/booking"
          className="inline-block bg-gold text-maroon px-10 py-5 rounded-lg text-lg font-semibold hover:bg-gold-600 transition-all transform hover:scale-105 shadow-lg"
        >
          Start Booking Process
        </Link>
      </motion.div>
    </div>
  );
}
