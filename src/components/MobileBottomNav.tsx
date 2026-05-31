import { Home, Grid, Info, Phone } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';

const navLinks = [
  { name: 'Home', path: '/', icon: Home },
  { name: 'Services', path: '/services', icon: Grid },
  { name: 'About', path: '/about', icon: Info },
  { name: 'Contact', path: '/contact', icon: Phone },
];

export default function MobileBottomNav() {
  const location = useLocation();

  return (
    <nav className="md:hidden fixed bottom-4 left-4 right-4 h-16 bg-white/80 backdrop-blur-xl border border-white/40 rounded-full flex items-center justify-around z-40 px-2 shadow-[0_8px_32px_rgba(0,0,0,0.1)] overflow-hidden pb-0">
      {navLinks.map((link) => {
        const isActive = location.pathname === link.path;
        const Icon = link.icon;
        
        return (
          <Link
            key={link.name}
            to={link.path}
            className="relative flex flex-1 items-center justify-center w-full h-full z-10"
          >
            {isActive && (
              <motion.div
                layoutId="activeTabBadge"
                className="absolute inset-y-2 inset-x-2 bg-brand-primary/15 rounded-full"
                transition={{ type: "spring", stiffness: 350, damping: 30 }}
              />
            )}
            <div className={`relative flex flex-col items-center justify-center p-1 z-20 ${isActive ? 'text-brand-primary' : 'text-slate-500 hover:text-slate-700'}`}>
              <motion.div
                animate={{ y: isActive ? -2 : 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
              >
                <Icon size={22} className={isActive ? 'stroke-[2.5px]' : 'stroke-2 mb-0.5'} />
              </motion.div>
              {isActive && (
                <motion.span 
                  initial={{ opacity: 0, scale: 0.8, y: 5 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ delay: 0.1, duration: 0.2 }}
                  className="text-[10px] font-bold mt-0.5 leading-none"
                >
                  {link.name}
                </motion.span>
              )}
            </div>
          </Link>
        );
      })}
    </nav>
  );
}
