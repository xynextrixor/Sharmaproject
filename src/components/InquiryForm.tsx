import React, { useState } from 'react';
import { Send, CheckCircle2, Loader2 } from 'lucide-react';

export default function InquiryForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const formData = new FormData(e.currentTarget);
    formData.append("access_key", "ec2fea05-58c9-45c3-a3ca-dbf187d5e93f");
    formData.append("subject", "New Inquiry from Sharma Digital");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setSubmitted(true);
      } else {
        setError('Submission failed. Please try again or contact us directly.');
      }
    } catch (err) {
      setError('An error occurred. Please try again or contact us directly.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center py-16">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-brand-primary mb-4 shrink-0">
          <CheckCircle2 size={32} />
        </div>
        <h3 className="text-xl font-bold text-brand-secondary mb-2">Inquiry Sent Successfully!</h3>
        <p className="text-sm text-slate-500 mb-6 max-w-sm">
          Thank you for reaching out. Your inquiry has been logged. Our staff will contact you at the provided phone number shortly.
        </p>
        <button 
          onClick={() => setSubmitted(false)}
          className="text-brand-primary text-sm font-semibold hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
      <h3 className="text-lg font-bold text-brand-secondary mb-4">Send us an Inquiry</h3>
      {error && <div className="mb-4 text-sm font-medium text-red-600 bg-red-50 p-3 rounded-lg border border-red-100">{error}</div>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Full Name</label>
            <input name="name" required type="text" className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-colors" placeholder="Enter your name" />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Phone Number</label>
            <input name="phone" required type="tel" className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-colors" placeholder="10-digit mobile number" />
          </div>
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1">Service Required</label>
          <select name="service" required className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-colors text-slate-700 outline-none">
            <option value="">Select a service...</option>
            <option value="Aadhaar / PAN Card Updates">Aadhaar / PAN Card Updates</option>
            <option value="Govt Scheme">Govt Scheme (PM Kisan, E-Shram, etc.)</option>
            <option value="Ticket Booking">Ticket Booking (Train, Flight)</option>
            <option value="Banking / Money Transfer">Banking / Money Transfer</option>
            <option value="Other">Other Services</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1">Message (Optional)</label>
          <textarea name="message" rows={4} className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-colors resize-none" placeholder="Any specific requirements..."></textarea>
        </div>
        <button disabled={loading} type="submit" className="w-full bg-brand-primary hover:bg-brand-primary-hover disabled:opacity-75 text-white py-3 rounded-lg font-bold text-sm shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2">
          {loading ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
          {loading ? 'Sending...' : 'Submit Inquiry'}
        </button>
      </form>
    </div>
  );
}
