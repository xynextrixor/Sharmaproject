export default function Footer() {
  return (
    <footer className="bg-brand-secondary text-white px-6 py-4 flex flex-col md:flex-row items-center justify-between text-[10px] uppercase tracking-widest shrink-0 font-medium z-10 border-t border-slate-800 w-full mt-auto">
      <div className="flex flex-col md:flex-row gap-2 md:gap-6 text-center md:text-left mb-3 md:mb-0">
        <span>Copyright &copy; {new Date().getFullYear()} Sharma Digital. All Rights Reserved.</span>
        <span className="text-slate-400">Government Approved Agency</span>
      </div>
      <div className="flex gap-4">
        <a href="#" className="hover:text-brand-primary transition-colors">Privacy Policy</a>
        <span className="text-brand-primary">Online Tracking Enabled</span>
      </div>
    </footer>
  );
}
