import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section id="home" className="bg-brand-secondary rounded-2xl p-6 lg:p-12 text-white relative overflow-hidden flex flex-col justify-center shadow-lg border border-slate-700/50 shrink-0 min-h-[320px] lg:min-h-[380px]">
      {/* Decorative Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none rounded-2xl"></div>
      <div className="relative z-10 w-full xl:max-w-xl">
        <div className="inline-block px-4 py-1.5 border border-brand-primary/40 text-brand-primary text-xs font-bold uppercase tracking-wider rounded-md mb-4 bg-brand-primary/5">
          Government Authorized CSC Center
        </div>
        
        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4 tracking-tight">
          One Stop Solution For All <span className="text-brand-primary">Digital<br className="hidden md:block" /> Services</span>
        </h1>
        
        <p className="text-slate-300 text-sm md:text-base mb-6 leading-relaxed max-w-xl">
          Fast, reliable, and transparent assistance for Aadhaar, PAN, Passport, and 50+ government
          schemes from the comfort of your local neighborhood.
        </p>
        
        <div className="flex flex-wrap gap-4">
          <Link
            to="/services"
            className="bg-[#10b981] hover:bg-[#059669] text-white px-8 py-3.5 rounded-full font-bold shadow-[0_4px_14px_0_rgba(16,185,129,0.39)] transition-colors text-sm"
          >
            Explore Services
          </Link>
          <Link
            to="/contact"
            className="bg-white/5 hover:bg-white/10 text-white border border-white/20 px-8 py-3.5 rounded-full font-bold transition-colors text-sm"
          >
            Contact Now
          </Link>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-brand-primary rounded-full opacity-[0.12] blur-[80px] pointer-events-none translate-x-1/3"></div>
      <div className="absolute top-10 right-10 w-32 h-32 bg-teal-500 rounded-full opacity-10 blur-3xl pointer-events-none"></div>
    </section>
  );
}
