import { useState } from 'react';
import { siteContent } from '../content';
import { Instagram, Facebook, Mail, Phone, MapPin, Check } from 'lucide-react';

export const Footer = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus('loading');
    await new Promise(resolve => setTimeout(resolve, 1500));
    setStatus('success');
    setEmail('');
  };

  return (
    <footer id="main-footer" className="relative z-20 bg-black/30 backdrop-blur-2xl border-t border-white/5 py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-brand-green-dark/90 to-transparent pointer-events-none" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-16 text-center md:text-left">
        {/* Brand Section */}
        <div className="space-y-8">
          <div className="flex items-center justify-center md:justify-start space-x-3">
            <div className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center">
              <span className="text-white font-serif text-lg">E</span>
            </div>
            <h2 className="text-2xl font-serif tracking-[0.2em] text-white">{siteContent.venueName.toUpperCase()}</h2>
          </div>
          <p className="text-[11px] text-white/50 uppercase tracking-[0.3em] font-light leading-relaxed max-w-xs mx-auto md:mx-0">
            {siteContent.tagline}
          </p>
          <div className="flex justify-center md:justify-start space-x-8 pt-4">
            <a href="#" className="text-white/40 hover:text-white transition-all hover-scale"><Instagram size={18} /></a>
            <a href="#" className="text-white/40 hover:text-white transition-all hover-scale"><Facebook size={18} /></a>
          </div>
        </div>

        {/* Contact info info */}
        <div className="space-y-8">
          <h3 className="text-[10px] uppercase tracking-[0.4em] font-semibold text-white/30">Location</h3>
          <ul className="space-y-5 text-xs text-white/60">
            <li className="flex items-center justify-center md:justify-start space-x-4">
              <span className="text-xs tracking-widest text-white/30">{siteContent.contact.phone}</span>
            </li>
            <li className="flex items-center justify-center md:justify-start space-x-4">
              <span className="text-xs tracking-widest text-white/30">{siteContent.contact.email}</span>
            </li>
            <li className="flex items-start justify-center md:justify-start space-x-4">
              <span className="text-[10px] uppercase tracking-widest leading-loose max-w-[220px] text-white/40">
                {siteContent.contact.address}
              </span>
            </li>
          </ul>
        </div>

        {/* Newsletter / Links */}
        <div className="space-y-8">
          <h3 className="text-[10px] uppercase tracking-[0.4em] font-semibold text-white/30">Stay Inspired</h3>
          {status === 'success' ? (
            <div className="flex items-center space-x-3 text-white">
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                <Check size={14} className="text-white" />
              </div>
              <p className="text-xs tracking-wide">You're on the list!</p>
            </div>
          ) : (
            <>
              <p className="text-xs text-white/50 leading-relaxed">Join our inner circle for estate updates and season inspiration.</p>
              <form onSubmit={handleSubscribe} className="flex w-full group">
                <input 
                  type="email" 
                  placeholder="Email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-white/5 text-white px-5 py-3 text-xs tracking-widest focus:outline-none w-full border border-white/10 rounded-l-full focus:border-white/30 transition-all placeholder:text-white/20" 
                  required
                />
                <button 
                  type="submit"
                  disabled={status === 'loading'}
                  className="bg-white/10 text-white px-8 py-3 text-[10px] uppercase tracking-widest hover:bg-white hover:text-brand-green-dark border border-white/10 rounded-r-full transition-all font-semibold disabled:opacity-50 btn-hover"
                >
                  {status === 'loading' ? '...' : 'Join'}
                </button>
              </form>
            </>
          )}
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[9px] uppercase tracking-[0.3em] text-white/30 space-y-4 md:space-y-0 text-center md:text-left">
        <p>© {new Date().getFullYear()} {siteContent.venueName}. All Rights Reserved.</p>
        <div className="flex space-x-10">
          <a href="#" className="hover:text-white transition-all">Privacy</a>
          <a href="#" className="hover:text-white transition-all">Terms</a>
        </div>
      </div>
    </footer>
  );
};
