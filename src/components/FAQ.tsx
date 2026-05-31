import { Plus, Minus } from 'lucide-react';
import { useState } from 'react';

const faqs = [
  {
    q: "What documents do I need for a new PAN card?",
    a: "You generally need Aadhaar card (for identity, address, and date of birth proof) and two recent passport-size photographs. Visit our center and we'll help verify your specific requirements."
  },
  {
    q: "How long does it take to update Aadhaar details?",
    a: "Online demographic updates typically take 5-7 working days to reflect. We provide quick biometric and demographic update assistance directly through authorized portals."
  },
  {
    q: "Do you help with online passport applications?",
    a: "Yes! We assist with new applications, renewals, uploading documents, payment processing, and booking your appointment at the PSK."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-white rounded-2xl p-5 lg:p-6 shadow-sm border border-slate-200">
      <h2 className="text-lg font-bold text-brand-secondary mb-4">Frequently Asked Questions</h2>
      <div className="space-y-3">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div 
              key={index} 
              className="border border-slate-100 rounded-xl bg-brand-background overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex items-center justify-between w-full p-4 text-left hover:bg-slate-100 transition-colors bg-white border-b border-transparent"
                style={{ borderBottomColor: isOpen ? '#f1f5f9' : 'transparent' }}
              >
                <span className="font-bold text-xs md:text-sm text-slate-800 pr-8">{faq.q}</span>
                <span className={`shrink-0 w-6 h-6 rounded-md flex items-center justify-center transition-colors ${isOpen ? 'bg-brand-primary text-white' : 'bg-slate-200 text-slate-600'}`}>
                  {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                </span>
              </button>
              {isOpen && (
                <div className="px-4 py-3 text-[11px] md:text-xs text-slate-500 leading-relaxed bg-brand-background">
                  {faq.a}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </section>
  );
}
