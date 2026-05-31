export default function Stats() {
  const stats = [
    { value: "5k+", label: "Customers", color: "text-brand-secondary" },
    { value: "100%", label: "Secure", color: "text-brand-primary" },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 shrink-0">
      {stats.map((stat, i) => (
        <div key={i} className="bg-white rounded-xl p-4 border border-slate-200 text-center shadow-sm">
          <div className={`text-2xl font-black ${stat.color}`}>{stat.value}</div>
          <div className="text-[10px] uppercase font-bold font-mono text-slate-400 mt-1 tracking-widest">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}
