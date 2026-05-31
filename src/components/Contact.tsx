import { MapPin, Phone, MessageSquare } from 'lucide-react';

export default function Contact() {
  return (
    <div className="bg-brand-primary rounded-2xl p-5 text-white shadow-lg flex flex-col pt-6">
      <h2 className="text-sm font-bold mb-4">Visit Our Center Today</h2>
      
      <div className="space-y-3 mb-5">
        <div className="flex items-start gap-3">
          <MapPin className="w-4 h-4 text-white/80 shrink-0 mt-0.5" />
          <p className="text-[11px] leading-relaxed font-medium">SHARMA DIGITAL WORLD, Address: 28.6529754, 77.679784</p>
        </div>
        <div className="flex items-center gap-3">
          <Phone className="w-4 h-4 text-white/80 shrink-0" />
          <p className="text-[11px] font-medium">Mon - Sat: 9:00 AM - 8:00 PM</p>
        </div>
        <div className="flex items-center gap-3">
          <MessageSquare className="w-4 h-4 text-white/80 shrink-0" />
          <p className="text-[11px] font-medium">sdworld955@gmail.com</p>
        </div>
      </div>
      
      <div className="rounded-xl overflow-hidden mb-5 border border-white/20 relative h-40">
        <iframe 
          src="https://maps.google.com/maps?q=28.6529754,77.679784&hl=en&z=19&output=embed" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 grayscale contrast-125 opacity-90 mix-blend-luminosity hover:mix-blend-normal hover:grayscale-0 transition-all duration-500"
        ></iframe>
      </div>
      
      <div className="bg-white/10 rounded-xl p-3 border border-white/20 mt-auto">
        <p className="text-[10px] uppercase font-bold mb-1 opacity-80 tracking-wider">Helpline Number</p>
        <p className="text-lg font-black">+91 81719 56876</p>
      </div>
    </div>
  );
}
