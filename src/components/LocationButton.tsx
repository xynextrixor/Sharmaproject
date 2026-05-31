import { MapPin } from 'lucide-react';
import { motion } from 'motion/react';

export default function LocationButton() {
  return (
    <motion.a
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 200, damping: 20 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      href="https://www.google.com/maps/place/SHARMA+DIGITAL+WORLD/@28.6529388,77.6800572,21z/data=!4m6!3m5!1s0x390c91ebe5f2c1bb:0xd5296d41740b16c!8m2!3d28.6529754!4d77.679784!16s%2Fg%2F11jgfs1n44?entry=ttu&g_ep=EgoyMDI2MDUyNy4wIKXMDSoASAFQAw%3D%3D"
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-[88px] md:bottom-6 right-6 z-50 bg-brand-primary text-white p-3 md:p-4 rounded-full shadow-[0_4px_12px_rgba(5,150,105,0.3)] flex items-center justify-center group border-2 border-white transition-all duration-300"
      aria-label="View Location on Google Maps"
    >
      <MapPin size={28} />
      {/* Tooltip */}
      <span className="absolute right-full mr-4 bg-white text-slate-800 text-sm font-bold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg pointer-events-none origin-right">
        View Location
        <span className="absolute top-1/2 -mt-1 -right-1 w-2 h-2 bg-white rotate-45" />
      </span>
    </motion.a>
  );
}
