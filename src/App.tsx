import React, { useState, useEffect } from 'react';
import { 
  MapPin, 
  Phone, 
  Clock, 
  Star, 
  Menu, 
  X, 
  ChevronRight, 
  Instagram, 
  Scissors, 
  Sparkles, 
  Heart,
  MessageCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  const services = [
    { name: 'Hair Styling & Cuts', icon: Scissors, desc: 'Expert cuts, styling, and treatments tailored to your unique look.' },
    { name: 'Facial Spa', icon: Sparkles, desc: 'Rejuvenating facials using premium products for glowing skin.' },
    { name: 'Bridal Makeover', icon: Heart, desc: 'Complete bridal packages to make your special day unforgettable.' },
    { name: 'Nail Care', icon: Star, desc: 'Professional manicures, pedicures, and nail art services.' },
  ];

  const reviews = [
    { name: 'Anushree Salunke', text: 'The staff was friendly, the service impeccable, and the atmosphere soothing.', rating: 5 },
    { name: 'Pappu L', text: 'Good experience for hair cut n haydra facial, thank you Pradnya di 😘😍', rating: 5 },
    { name: 'Himani Barahate', text: 'The ambiance is relaxing, and they use quality products.', rating: 5 },
  ];

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-800 selection:bg-primary-200 selection:text-primary-900">
      {/* Navigation */}
      <header 
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <a href="#home" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-full bg-primary-600 flex items-center justify-center text-white font-serif text-xl italic group-hover:bg-primary-700 transition-colors">
              L
            </div>
            <span className={`font-serif text-xl font-medium ${isScrolled ? 'text-stone-900' : 'text-stone-900 md:text-white'} transition-colors`}>
              Looks Beauty
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className={`text-sm font-medium hover:text-primary-500 transition-colors ${
                  isScrolled ? 'text-stone-600' : 'text-white/90'
                }`}
              >
                {link.name}
              </a>
            ))}
            <a 
              href="tel:09922446447"
              className="bg-primary-600 hover:bg-primary-700 text-white px-5 py-2.5 rounded-full text-sm font-medium transition-all shadow-md hover:shadow-lg flex items-center gap-2"
            >
              <Phone className="w-4 h-4" />
              Book Now
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-stone-900 bg-white/50 backdrop-blur-sm rounded-full"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-stone-900/40 backdrop-blur-sm md:hidden"
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 bottom-0 w-4/5 max-w-sm bg-white shadow-2xl flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-5 flex justify-between items-center border-b border-stone-100">
                <span className="font-serif text-xl font-medium text-stone-900">Menu</span>
                <button 
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-stone-500 hover:text-stone-900 bg-stone-100 rounded-full"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex flex-col p-5 gap-4">
                {navLinks.map((link) => (
                  <a 
                    key={link.name} 
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-lg font-medium text-stone-700 hover:text-primary-600 py-2 border-b border-stone-50"
                  >
                    {link.name}
                  </a>
                ))}
                <a 
                  href="tel:09922446447"
                  className="mt-4 bg-primary-600 text-white px-5 py-3 rounded-xl text-center font-medium flex items-center justify-center gap-2"
                >
                  <Phone className="w-5 h-5" />
                  Call to Book: 099224 46447
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="home" className="relative min-h-[90vh] flex items-center pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=2574&auto=format&fit=crop" 
            alt="Salon interior" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-stone-900/60 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-stone-900/20 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-2xl text-white"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-sm font-medium mb-6">
              <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              <span>4.9/5 Rating on Google</span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-medium leading-tight mb-6">
              Reveal Your <br/>
              <span className="text-primary-300 italic">True Beauty</span>
            </h1>
            <p className="text-lg md:text-xl text-stone-200 mb-8 max-w-lg font-light leading-relaxed">
              Pimpri-Chinchwad's premier beauty parlour with over 11 years of experience in creating stunning makeovers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="tel:09922446447"
                className="bg-primary-600 hover:bg-primary-500 text-white px-8 py-4 rounded-full text-center font-medium transition-all flex items-center justify-center gap-2 text-lg shadow-lg shadow-primary-900/20"
              >
                Book Appointment
                <ChevronRight className="w-5 h-5" />
              </a>
              <a 
                href="#services"
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full text-center font-medium transition-all flex items-center justify-center text-lg"
              >
                Explore Services
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-2xl overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=2669&auto=format&fit=crop" 
                  alt="Makeup artist at work" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-primary-50 p-8 rounded-2xl shadow-xl hidden md:block max-w-xs">
                <div className="text-4xl font-serif text-primary-600 mb-2">11+</div>
                <div className="font-medium text-stone-800">Years of Experience</div>
                <p className="text-sm text-stone-500 mt-2">Delivering excellence in beauty and skincare treatments.</p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-sm font-bold tracking-widest text-primary-600 uppercase mb-3">About Us</h2>
              <h3 className="text-4xl md:text-5xl font-serif text-stone-900 mb-6 leading-tight">
                Your Sanctuary for <span className="italic text-stone-500">Self-Care</span>
              </h3>
              <p className="text-lg text-stone-600 mb-6 leading-relaxed">
                Looks Beauty & Makeover is a leading beauty parlour in Pimpri-Chinchwad, Maharashtra. We pride ourselves on providing a relaxing ambiance where our expert team uses only premium quality products.
              </p>
              <p className="text-stone-600 mb-8 leading-relaxed">
                Whether you're preparing for your wedding day, need a refreshing facial spa, or looking for a complete hair transformation, our dedicated professionals are here to bring your vision to life.
              </p>
              
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="flex gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary-50 flex items-center justify-center shrink-0">
                    <Sparkles className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-stone-900">Premium Products</h4>
                    <p className="text-sm text-stone-500">Only the best for your skin</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary-50 flex items-center justify-center shrink-0">
                    <Heart className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-stone-900">Expert Staff</h4>
                    <p className="text-sm text-stone-500">Highly trained professionals</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-sm font-bold tracking-widest text-primary-600 uppercase mb-3">Our Services</h2>
            <h3 className="text-4xl font-serif text-stone-900 mb-4">What We Offer</h3>
            <p className="text-stone-600">
              From routine maintenance to complete makeovers, we offer a comprehensive range of beauty services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div 
                key={service.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow group"
              >
                <div className="w-14 h-14 rounded-xl bg-primary-50 flex items-center justify-center mb-6 group-hover:bg-primary-600 transition-colors">
                  <service.icon className="w-7 h-7 text-primary-600 group-hover:text-white transition-colors" />
                </div>
                <h4 className="text-xl font-serif font-medium text-stone-900 mb-3">{service.name}</h4>
                <p className="text-stone-600 text-sm leading-relaxed mb-6">
                  {service.desc}
                </p>
                <a href="tel:09922446447" className="inline-flex items-center text-sm font-medium text-primary-600 hover:text-primary-700 group-hover:translate-x-1 transition-transform">
                  Book Service <ChevronRight className="w-4 h-4 ml-1" />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-sm font-bold tracking-widest text-primary-600 uppercase mb-3">Testimonials</h2>
              <h3 className="text-4xl font-serif text-stone-900 mb-4">What Our Clients Say</h3>
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <span className="font-medium text-stone-900">4.8/5</span>
                <span className="text-stone-500 text-sm">(164+ reviews on Justdial & Google)</span>
              </div>
            </div>
            <a 
              href="https://www.google.com/search?q=Looks+Beauty+%26+Makeover+Pimpri-Chinchwad" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-6 py-3 border border-stone-200 rounded-full text-sm font-medium hover:bg-stone-50 transition-colors"
            >
              View all reviews
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-stone-50 p-8 rounded-2xl"
              >
                <div className="flex mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-stone-700 italic mb-6 leading-relaxed">"{review.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-stone-200 flex items-center justify-center font-medium text-stone-600">
                    {review.name.charAt(0)}
                  </div>
                  <span className="font-medium text-stone-900">{review.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Location Section */}
      <section id="contact" className="py-24 bg-stone-900 text-stone-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl font-serif text-white mb-8">Visit Our Salon</h2>
              
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-medium text-lg mb-1">Location</h4>
                    <p className="leading-relaxed">
                      Shinde Nagar, Mulanagar,<br />
                      Old Sangvi, Pimpri-Chinchwad,<br />
                      Maharashtra 411027
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-medium text-lg mb-1">Contact</h4>
                    <p className="mb-2">Call us to book an appointment</p>
                    <a href="tel:09922446447" className="text-2xl font-serif text-primary-400 hover:text-primary-300 transition-colors">
                      099224 46447
                    </a>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-medium text-lg mb-1">Hours</h4>
                    <p>Open Daily</p>
                    <p className="text-primary-400 font-medium">Closes at 8:00 PM</p>
                    <p className="text-sm text-stone-500 mt-2">Usually busy around 4:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="h-[400px] lg:h-auto rounded-2xl overflow-hidden bg-stone-800 relative">
              {/* Map Placeholder - In a real app, use Google Maps iframe */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
                <MapPin className="w-12 h-12 text-stone-600 mb-4" />
                <p className="text-stone-400 mb-4">Interactive map would load here.</p>
                <a 
                  href="https://maps.google.com/?q=Looks+Beauty+Makeover+Shinde+Nagar+Old+Sangvi" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-white text-stone-900 rounded-full text-sm font-medium hover:bg-stone-100 transition-colors"
                >
                  Get Directions on Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-950 text-stone-500 py-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center text-white font-serif italic">
              L
            </div>
            <span className="font-serif text-lg text-stone-300">
              Looks Beauty & Makeover
            </span>
          </div>
          
          <p className="text-sm text-center md:text-left">
            © {new Date().getFullYear()} Looks Beauty & Makeover. All rights reserved.
          </p>
          
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-all">
              <Instagram className="w-4 h-4" />
            </a>
          </div>
        </div>
      </footer>

      {/* Floating Call to Action Buttons */}
      <AnimatePresence>
        {isScrolled && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-6 right-6 z-50 flex flex-col gap-3"
          >
            {/* WhatsApp Button */}
            <motion.a
              href="https://wa.me/919922446447"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="bg-green-600 hover:bg-green-700 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2 group"
              aria-label="Chat on WhatsApp"
            >
              <MessageCircle className="w-5 h-5" />
              <span className="hidden sm:inline text-sm font-medium">WhatsApp</span>
            </motion.a>

            {/* Call Button */}
            <motion.a
              href="tel:09922446447"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3, delay: 0.2 }}
              className="bg-primary-600 hover:bg-primary-700 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2 group"
              aria-label="Call to book appointment"
            >
              <Phone className="w-5 h-5" />
              <span className="hidden sm:inline text-sm font-medium">Call Now</span>
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
