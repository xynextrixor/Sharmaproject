import { HeartHandshake, ShieldCheck, Zap } from 'lucide-react';

export default function WhyChooseUs() {
  const features = [
    { icon: <Zap size={16} />, title: "Fast Service", desc: "Swift processing" },
    { icon: <HeartHandshake size={16} />, title: "Trusted Support", desc: "Honest guidance" },
    { icon: <ShieldCheck size={16} />, title: "Secure Process", desc: "Data privacy" },
  ];

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 shrink-0">
      <h2 className="text-sm font-bold text-brand-secondary mb-4">Why Choose Us</h2>
      <div className="flex flex-col gap-3">
        {features.map((feat, index) => (
          <div key={index} className="px-3 py-2 rounded-xl border border-slate-100 bg-brand-background flex items-center gap-3 hover:border-brand-primary transition-colors">
            <div className="w-8 h-8 bg-brand-secondary text-white rounded-lg flex items-center justify-center shrink-0">
              {feat.icon}
            </div>
            <div>
              <h4 className="font-bold text-xs text-slate-800">{feat.title}</h4>
              <p className="text-[10px] text-slate-500">{feat.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
