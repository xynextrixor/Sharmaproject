import About from '../components/About';

export default function AboutPage() {
  return (
    <div className="flex flex-col gap-4 md:gap-6 flex-1">
      <div className="bg-brand-secondary rounded-2xl p-6 lg:p-12 text-white relative overflow-hidden flex flex-col justify-center shadow-md border border-slate-800 shrink-0 min-h-[200px]">
        <h1 className="text-3xl lg:text-4xl font-extrabold leading-tight mb-4">
          About <span className="text-brand-primary">Sharma Digital</span>
        </h1>
        <p className="text-slate-300 text-sm max-w-2xl leading-relaxed">
          Learn more about our mission, our team, and our commitment to providing accessible government services to every citizen efficiently.
        </p>
        <div className="absolute top-10 right-10 w-32 h-32 bg-blue-500 rounded-full opacity-15 blur-2xl pointer-events-none"></div>
      </div>
      <About />
    </div>
  );
}
