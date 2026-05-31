import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LocationButton from './components/LocationButton';
import MobileBottomNav from './components/MobileBottomNav';

import Home from './pages/Home';
import ServicesPage from './pages/ServicesPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  return (
    <Router>
      <div className="relative min-h-screen bg-brand-background text-slate-900 font-sans flex flex-col selection:bg-brand-primary/30 selection:text-brand-secondary pb-24 md:pb-0">
        <Navbar />
        <main className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-6 pt-20 md:pt-24 pb-6 flex flex-col">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
        <MobileBottomNav />
        <LocationButton />
      </div>
    </Router>
  );
}
