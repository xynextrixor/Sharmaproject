import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  CreditCard, FileText, Globe, Plane, MonitorUp, 
  MapPin, Stamp, Briefcase, UserCheck, HeartPulse, HardHat,
  Sprout, Building, BadgeCheck, GraduationCap, Landmark, Banknote,
  Receipt, Shield, Train, Copy, Printer, Layers, Scan, FileBadge, MousePointerClick, Search
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const allServices = [
  { icon: <UserCheck size={24} />, title: "Aadhaar Services", desc: "Update, PVC print & biometrics", color: "text-blue-600", bg: "bg-blue-100" },
  { icon: <CreditCard size={24} />, title: "PAN Card Services", desc: "New application & corrections", color: "text-orange-600", bg: "bg-orange-100" },
  { icon: <Globe size={24} />, title: "Passport Services", desc: "New & Renewal Assistance", color: "text-yellow-600", bg: "bg-yellow-100" },
  { icon: <HeartPulse size={24} />, title: "Ayushman Card", desc: "Registration and print", color: "text-rose-600", bg: "bg-rose-100" },
  { icon: <HardHat size={24} />, title: "E-Shram Registration", desc: "Labor card generation", color: "text-amber-600", bg: "bg-amber-100" },
  { icon: <Sprout size={24} />, title: "PM Kisan Registration", desc: "Farmer scheme assistance", color: "text-green-600", bg: "bg-green-100" },
  { icon: <Building size={24} />, title: "Udyam Registration", desc: "MSME registration", color: "text-cyan-600", bg: "bg-cyan-100" },
  { icon: <BadgeCheck size={24} />, title: "Voter ID Services", desc: "New application and changes", color: "text-indigo-600", bg: "bg-indigo-100" },
  { icon: <FileText size={24} />, title: "Online Form Filling", desc: "All online applications", color: "text-violet-600", bg: "bg-violet-100" },
  { icon: <GraduationCap size={24} />, title: "Scholarship Forms", desc: "State and National portals", color: "text-pink-600", bg: "bg-pink-100" },
  { icon: <Briefcase size={24} />, title: "Government Scheme Applications", desc: "Apply for all public schemes", color: "text-emerald-600", bg: "bg-emerald-100" },
  { icon: <Landmark size={24} />, title: "Banking Services", desc: "Account opening & AEPS", color: "text-purple-600", bg: "bg-purple-100" },
  { icon: <Banknote size={24} />, title: "Money Transfer", desc: "Domestic money remittance", color: "text-lime-600", bg: "bg-lime-100" },
  { icon: <Receipt size={24} />, title: "Bill Payments", desc: "Electricity, water, gas bills", color: "text-teal-600", bg: "bg-teal-100" },
  { icon: <Shield size={24} />, title: "Insurance Services", desc: "Life, motor & health insurance", color: "text-sky-600", bg: "bg-sky-100" },
  { icon: <Train size={24} />, title: "Railway Ticket Booking", desc: "IRCTC authorized agent", color: "text-blue-600", bg: "bg-blue-100" },
  { icon: <Plane size={24} />, title: "Flight Ticket Booking", desc: "Domestic & international", color: "text-red-600", bg: "bg-red-100" },
  { icon: <Copy size={24} />, title: "Photocopy", desc: "B&W and color", color: "text-slate-600", bg: "bg-slate-100" },
  { icon: <Printer size={24} />, title: "Printing", desc: "Document printing services", color: "text-orange-600", bg: "bg-orange-100" },
  { icon: <Layers size={24} />, title: "Lamination", desc: "ID cards and documents", color: "text-amber-600", bg: "bg-amber-100" },
  { icon: <Scan size={24} />, title: "Scanning", desc: "High quality document scan", color: "text-green-600", bg: "bg-green-100" },
  { icon: <FileBadge size={24} />, title: "Resume Making", desc: "Professional CV design", color: "text-violet-600", bg: "bg-violet-100" },
  { icon: <MousePointerClick size={24} />, title: "Internet Browsing", desc: "High-speed internet access", color: "text-cyan-600", bg: "bg-cyan-100" },
];

export default function Services() {
  const location = useLocation();
  const isHomePage = location.pathname === "/";
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  // Show fewer services on home page, or all on services page
  const baseServices = isHomePage ? allServices.slice(0, 8) : allServices;
  const displayedServices = baseServices.filter(service => 
    service.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    service.desc.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section id="services" className={`bg-white rounded-2xl p-5 lg:p-6 shadow-sm border border-slate-200 overflow-hidden ${isHomePage ? '' : 'flex-1'}`}>
      <div className={`flex flex-col ${!isHomePage ? 'md:flex-row' : ''} justify-between md:items-center gap-4 mb-5`}>
        <h2 className="text-lg font-bold text-brand-secondary">{isHomePage ? "Popular Digital Services" : "All Digital Services"}</h2>
        {isHomePage ? (
          <Link to="/services" className="hidden sm:block text-brand-primary text-xs font-semibold hover:underline">View All 20+ Services &rarr;</Link>
        ) : (
          <div className="relative w-full md:w-64">
            <input 
              type="text" 
              placeholder="Search services..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-colors"
            />
            <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
          </div>
        )}
      </div>

      {displayedServices.length === 0 ? (
        <div className="py-12 text-center">
          <p className="text-slate-500 font-medium">No services found matching "{searchQuery}"</p>
          <button onClick={() => setSearchQuery("")} className="mt-2 text-brand-primary text-sm font-semibold hover:underline">Clear search</button>
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
        {isLoading ? (
          Array.from({ length: isHomePage ? 8 : 12 }).map((_, index) => (
            <div key={`skeleton-${index}`} className="p-3 lg:p-4 rounded-xl border border-slate-200 bg-slate-50 flex flex-col animate-pulse block">
              <div className="w-10 h-10 rounded-lg bg-slate-200 mb-3 shrink-0"></div>
              <div className="h-4 lg:h-5 bg-slate-200 rounded w-3/4 mb-2"></div>
              <div className="h-3 bg-slate-200 rounded w-full mb-1"></div>
              <div className="h-3 bg-slate-200 rounded w-2/3"></div>
            </div>
          ))
        ) : (
          displayedServices.map((service, index) => {
            const whatsappUrl = `https://wa.me/918171956876?text=${encodeURIComponent(`Hi, I'm interested in the "${service.title}" service.`)}`;
            return (
            <motion.a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              whileHover={{ y: -2, borderColor: 'var(--color-brand-primary)' }}
              style={{ border: '1px solid var(--color-brand-secondary)' }}
              key={index}
              className="p-3 lg:p-4 rounded-xl hover:shadow-md transition-all group cursor-pointer bg-brand-background flex flex-col block"
            >
              <div className={`w-10 h-10 ${service.bg} ${service.color} rounded-lg flex items-center justify-center mb-3 group-hover:bg-brand-primary group-hover:text-white transition-colors shrink-0`}>
                {service.icon}
              </div>
              <h3 className="font-bold text-xs lg:text-sm mb-1 text-slate-800">{service.title}</h3>
              <p className="text-[10px] lg:text-xs text-slate-500 leading-tight">{service.desc}</p>
            </motion.a>
          )})
        )}
        </div>
      )}
    </section>
  );
}
