export default function Process() {
  const steps = [
    { title: "Visit Center", desc: "Bring your documents" },
    { title: "Verification", desc: "We check your eligibility" },
    { title: "Process Done", desc: "Collect your final papers" }
  ];

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 shrink-0">
      <h2 className="text-sm font-bold text-brand-secondary mb-4">How It Works</h2>
      <div className="space-y-4">
        {steps.map((step, index) => (
          <div key={index} className="flex gap-3 items-start">
            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${index === 0 ? 'bg-brand-primary text-white' : 'bg-brand-secondary text-white'}`}>
              {index + 1}
            </div>
            <div>
              <p className="text-xs font-bold text-slate-800 mb-0.5">{step.title}</p>
              <p className="text-[10px] text-slate-500 leading-relaxed">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
