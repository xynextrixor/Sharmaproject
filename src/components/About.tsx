import { CheckCircle2, MapPin } from 'lucide-react';
import storeFrontImg from '../assets/images/regenerated_image_1780218916418.png';

export default function About() {
  return (
    <section id="about" className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
      <div className="flex flex-col md:flex-row gap-6 items-center">
        <div className="w-full md:w-1/3 shrink-0">
          <img 
            src={storeFrontImg} 
            alt="Sharma Digital World Store Front" 
            className="w-full h-auto aspect-[4/3] md:aspect-square object-cover rounded-xl shadow-sm border border-slate-100"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = "https://images.unsplash.com/photo-1556740749-887f6717dea4?q=80&w=2070&auto=format&fit=crop";
            }}
          />
        </div>
        <div className="flex-1">
          <h2 className="text-lg font-bold text-brand-secondary mb-3">About Our Center</h2>
          <div className="space-y-2 text-xs md:text-sm text-slate-600 leading-relaxed mb-4">
            <p>
              We help citizens access digital and government services easily through our modern Cyber Cafe and CSC center. Our mission is to provide fast, reliable, and transparent services.
            </p>
            <p>
              Navigating online portals can be frustrating. Our certified team ensures your applications are filled correctly the first time, saving you time and hassle.
            </p>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-medium text-brand-secondary">
            {[
              "Authorized CSC Center",
              "Secure data handling",
              "Instant processing",
              "Friendly neighborhood support"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-2">
                <CheckCircle2 className="text-brand-primary shrink-0" size={14} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          
          <div className="mt-6">
            <a 
              href="https://www.google.com/maps/place/SHARMA+DIGITAL+WORLD/@28.6529686,77.6797973,20.33z/data=!4m15!1m8!3m7!1s0x390c91c4f9c727a7:0x6dbde3840dd4f11e!2sKaranpur+Jatt,+Uttar+Pradesh+245301!3b1!8m2!3d28.6528153!4d77.6851069!16s%2Fg%2F12hl50b6p!3m5!1s0x390c91ebe5f2c1bb:0xd5296d41740b16c!8m2!3d28.6529754!4d77.679784!16s%2Fg%2F11jgfs1n44?entry=ttu&g_ep=EgoyMDI2MDUyNy4wIKXMDSoASAFQAw%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-brand-secondary text-white text-sm font-medium rounded-lg hover:bg-brand-secondary/90 transition-colors shadow-sm"
            >
              <MapPin size={16} className="text-brand-primary" />
              View Location on Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
