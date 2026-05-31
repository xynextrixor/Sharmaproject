import Hero from '../components/Hero';
import Services from '../components/Services';
import WhyChooseUs from '../components/WhyChooseUs';
import Stats from '../components/Stats';
import Process from '../components/Process';
import Testimonials from '../components/Testimonials';

export default function Home() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6 flex-1 items-start">
      <div className="lg:col-span-8 flex flex-col gap-4 md:gap-6">
        <Hero />
        <Services />
      </div>
      <div className="lg:col-span-4 flex flex-col gap-4 md:gap-6 lg:sticky lg:top-24">
        <Stats />
        <Process />
        <WhyChooseUs />
        <Testimonials />
      </div>
    </div>
  );
}
