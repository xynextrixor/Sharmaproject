import Contact from '../components/Contact';
import FAQ from '../components/FAQ';
import InquiryForm from '../components/InquiryForm';

export default function ContactPage() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6 flex-1 items-start">
      <div className="lg:col-span-8 flex flex-col gap-4 md:gap-6 shrink-0">
        <div className="bg-brand-secondary rounded-2xl p-6 lg:p-12 text-white relative overflow-hidden flex flex-col justify-center shadow-md border border-slate-800 shrink-0 min-h-[250px]">
          <h1 className="text-3xl lg:text-4xl font-extrabold leading-tight mb-4">
            Get In <span className="text-brand-primary">Touch</span>
          </h1>
          <p className="text-slate-300 text-sm max-w-2xl leading-relaxed">
            We are here to assist you with any digital or government service queries. Visit our center or reach out to us online.
          </p>
          <div className="absolute top-10 right-10 w-32 h-32 bg-green-500 rounded-full opacity-15 blur-2xl pointer-events-none"></div>
        </div>
        <InquiryForm />
        <FAQ />
      </div>
      <div className="lg:col-span-4 flex flex-col gap-4 md:gap-6 shrink-0 lg:sticky lg:top-24">
        <Contact />
      </div>
    </div>
  );
}
