import { Link, useLocation } from 'react-router-dom';
import { ReactNode, useEffect, useState } from 'react';
import { Menu, X, Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (isAdminRoute) {
    return <>{children}</>;
  }

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/exhibits', label: 'Exhibits' },
    { to: '/tickets', label: 'Tickets' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 smooth-scroll">
      {/* Sticky Navigation */}
      <nav
        className={`bg-maroon text-white shadow-lg transition-all duration-300 ${
          isScrolled ? 'sticky top-0 z-50 shadow-xl' : 'relative'
        }`}
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link
              to="/"
              className="text-2xl font-serif font-bold hover:text-gold transition-colors flex items-center gap-2"
            >
              <span className="text-3xl">🏛️</span>
              <span>South Karnataka Heritage Museum</span>
            </Link>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`relative group py-2 transition-colors ${
                    location.pathname === link.to ? 'text-gold' : 'hover:text-gold'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-0 w-full h-0.5 bg-gold transform transition-all duration-300 ${
                      location.pathname === link.to
                        ? 'scale-x-100'
                        : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </Link>
              ))}
              <Link
                to="/booking"
                className="bg-gold text-maroon px-6 py-2 rounded-lg hover:bg-gold-600 transition-all transform hover:scale-105 font-semibold shadow-lg"
              >
                Book Now
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-white hover:text-gold transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-3 animate-slide-up">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block py-2 px-4 rounded-lg transition-colors ${
                    location.pathname === link.to
                      ? 'bg-gold text-maroon font-semibold'
                      : 'hover:bg-maroon-700'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/booking"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block bg-gold text-maroon px-4 py-2 rounded-lg text-center font-semibold hover:bg-gold-600 transition-colors"
              >
                Book Now
              </Link>
            </div>
          )}
        </div>
      </nav>

      <main>{children}</main>

      {/* Enhanced Footer */}
      <footer className="bg-gradient-to-br from-maroon via-maroon-800 to-maroon-900 text-white mt-20">
        <div className="container mx-auto px-4 py-12">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            {/* Museum Info */}
            <div>
              <h3 className="text-2xl font-serif text-gold mb-4 flex items-center gap-2">
                <span>🏛️</span>
                <span>South Karnataka Heritage Museum</span>
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Preserving and celebrating the rich cultural heritage of South India through
                art, history, and tradition.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold text-gold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li>
                  <Link to="/" className="text-gray-300 hover:text-gold transition-colors text-sm">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="text-gray-300 hover:text-gold transition-colors text-sm">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/exhibits" className="text-gray-300 hover:text-gold transition-colors text-sm">
                    Exhibits
                  </Link>
                </li>
                <li>
                  <Link to="/tickets" className="text-gray-300 hover:text-gold transition-colors text-sm">
                    Tickets
                  </Link>
                </li>
                <li>
                  <Link to="/booking" className="text-gray-300 hover:text-gold transition-colors text-sm">
                    Book Now
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-semibold text-gold mb-4">Contact Us</h4>
              <ul className="space-y-3 text-sm text-gray-300">
                <li className="flex items-start gap-2">
                  <MapPin size={18} className="text-gold mt-1 flex-shrink-0" />
                  <span>
                    123 Museum Road, Near Cubbon Park<br />
                    Bangalore - 560001, Karnataka, India
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone size={18} className="text-gold flex-shrink-0" />
                  <a href="tel:+918012345678" className="hover:text-gold transition-colors">
                    +91-80-1234-5678
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail size={18} className="text-gold flex-shrink-0" />
                  <a
                    href="mailto:info@bangaloremuseum.in"
                    className="hover:text-gold transition-colors"
                  >
                    info@bangaloremuseum.in
                  </a>
                </li>
              </ul>
            </div>

            {/* Social Media */}
            <div>
              <h4 className="text-lg font-semibold text-gold mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="w-10 h-10 bg-maroon-700 rounded-full flex items-center justify-center hover:bg-gold hover:text-maroon transition-all transform hover:scale-110"
                  aria-label="Facebook"
                >
                  <Facebook size={20} />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-maroon-700 rounded-full flex items-center justify-center hover:bg-gold hover:text-maroon transition-all transform hover:scale-110"
                  aria-label="Instagram"
                >
                  <Instagram size={20} />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-maroon-700 rounded-full flex items-center justify-center hover:bg-gold hover:text-maroon transition-all transform hover:scale-110"
                  aria-label="Twitter"
                >
                  <Twitter size={20} />
                </a>
              </div>
              <p className="text-gray-400 text-xs mt-4">
                Opening Hours:<br />
                Tuesday - Sunday: 10:00 AM - 6:00 PM<br />
                Monday: Closed
              </p>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-maroon-700 pt-6 text-center">
            <p className="text-gray-400 text-sm">
              © 2025 South Karnataka Heritage Museum. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
