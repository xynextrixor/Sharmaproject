import { Star } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    { name: "Rajesh K.", text: "Sorted my registration in under an hour. Very professional staff.", highlight: true },
    { name: "Amit S.", text: "Super smooth passport application. Uploaded all docs perfectly." },
  ];

  return (
    <div className="bg-brand-secondary rounded-2xl p-5 shadow-sm border border-slate-800 shrink-0 text-white">
      <h2 className="text-sm font-bold mb-4">What Our Clients Say</h2>
      <div className="space-y-3">
        {testimonials.map((testimonial, index) => (
          <div key={index} className={`p-4 rounded-xl border border-white/10 ${testimonial.highlight ? 'bg-white/5' : 'bg-transparent'}`}>
            <div className="flex gap-1 text-brand-primary mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={10} fill="currentColor" />
              ))}
            </div>
            <p className="text-[11px] text-slate-300 mb-2 italic">"{testimonial.text}"</p>
            <h4 className="font-bold text-[10px] text-white uppercase font-mono tracking-wider">{testimonial.name}</h4>
          </div>
        ))}
      </div>
    </div>
  );
}
