import Services from '../components/Services';
import FAQ from '../components/FAQ';

export default function ServicesPage() {
  return (
    <div className="flex flex-col gap-4 md:gap-6 flex-1">
      <div className="bg-brand-secondary rounded-2xl p-6 lg:p-12 text-white relative overflow-hidden flex flex-col justify-center shadow-md border border-slate-800 shrink-0 min-h-[200px]">
        <h1 className="text-3xl lg:text-4xl font-extrabold leading-tight mb-4">
          All <span className="text-brand-primary">Digital & Govt Services</span>
        </h1>
        <p className="text-slate-300 text-sm max-w-2xl leading-relaxed">
          Explore our comprehensive range of digital and government services. We offer fast, reliable, and secure assistance for all your civic needs.
        </p>
        <div className="absolute top-10 right-10 w-32 h-32 bg-brand-primary rounded-full opacity-15 blur-2xl pointer-events-none"></div>
      </div>
      <Services />
      <FAQ />
    </div>
  );
}
