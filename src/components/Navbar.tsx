import { MonitorSmartphone, Menu, X, MessageCircle, Download } from 'lucide-react';
import { useState, useEffect } from 'react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services' },
  { name: 'About Us', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { isInstallable, install } = usePWAInstall();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY >= 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 h-16 px-4 md:px-6 flex items-center justify-between z-50 shrink-0 transition-all duration-300 ${scrolled ? 'bg-[#059669]/95 backdrop-blur-md shadow-md border-b-transparent' : 'bg-white border-b border-slate-200'}`}>
      <div className="max-w-7xl mx-auto w-full flex justify-between items-center h-full">
        {/* Logo */}
        <div className="flex-shrink-0 flex items-center gap-2">
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors duration-300 ${scrolled ? 'bg-white text-[#059669]' : 'bg-brand-primary text-white'}`}>
            <MonitorSmartphone size={20} />
          </div>
          <div>
            <Link to="/" className={`font-display font-bold text-xl tracking-tight block leading-none transition-colors duration-300 ${scrolled ? 'text-white' : 'text-brand-secondary'}`}>
              Sharma <span className={`transition-colors duration-300 ${scrolled ? 'text-white/90' : 'text-brand-primary'}`}>Digital</span>
            </Link>
          </div>
        </div>

        {/* Desktop Menu */}
        <div className={`hidden md:flex items-center space-x-6 text-sm font-medium transition-colors duration-300 ${scrolled ? 'text-white/90' : 'text-slate-600'}`}>
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            
            let linkClass = '';
            if (scrolled) {
              linkClass = isActive ? 'text-white' : 'hover:text-white/80';
            } else {
              linkClass = isActive ? 'text-brand-primary' : 'hover:text-brand-primary';
            }
            
            return (
              <Link
                key={link.name}
                to={link.path}
                className={`transition-colors duration-300 ${linkClass}`}
              >
                {link.name}
              </Link>
            )
          })}
        </div>

        {/* Desktop Buttons */}
        <div className="hidden md:flex items-center gap-3">
          {isInstallable && (
            <button
              onClick={install}
              className={`px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2 shadow-sm hover:shadow-md transition-all duration-300 ${scrolled ? 'bg-white text-[#059669]' : 'bg-brand-primary text-white'}`}
            >
              <Download size={16} />
              Install App
            </button>
          )}
          <a
            href="https://wa.me/918171956876"
            target="_blank"
            rel="noreferrer"
            className={`px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2 shadow-sm hover:shadow-md transition-all duration-300 ${scrolled ? 'bg-white text-[#25D366]' : 'bg-[#25D366] text-white'}`}
          >
            <MessageCircle size={16} />
            Chat on WhatsApp
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`p-2 transition-colors duration-300 ${scrolled ? 'text-white hover:text-white/80' : 'text-slate-600 hover:text-brand-primary'}`}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden absolute top-16 left-0 right-0 bg-white border-b border-slate-200 shadow-lg"
          >
            <div className="px-4 py-4 space-y-2">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`block px-3 py-2 text-sm font-medium hover:bg-brand-background rounded-md transition-colors ${isActive ? 'text-brand-primary bg-brand-background' : 'text-slate-600 hover:text-brand-primary'}`}
                  >
                    {link.name}
                  </Link>
                );
              })}
              {isInstallable && (
                <button
                  onClick={install}
                  className="flex items-center justify-center gap-2 mt-4 bg-brand-primary text-white px-4 py-2 rounded-full text-sm font-semibold shadow-sm w-full"
                >
                  <Download size={16} />
                  Install App
                </button>
              )}
              <a
                href="https://wa.me/918171956876"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 mt-2 bg-[#25D366] text-white px-4 py-2 rounded-full text-sm font-semibold shadow-sm w-full"
              >
                <MessageCircle size={16} />
                Chat on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
