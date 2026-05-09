import { useState } from 'react';
import { Hero } from '../components/Hero';
import { siteContent } from '../content';
import { SectionHeader } from '../components/SectionHeader';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export const Contact = () => {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        date: '',
        message: ''
    });
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.firstName || !formData.email || !formData.message) {
            setError('Please fill in all required fields.');
            return;
        }
        
        setError(null);
        setStatus('submitting');
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        setStatus('success');
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <div id="contact-page">
            <Hero title="Begin Your Story" imageUrl="https://picsum.photos/seed/contact-hero/1920/1080" />
            
            <section className="py-24 px-6 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
                <div className="space-y-12">
                   <SectionHeader label="Get in Touch" title="Inquire about your date" />
                   
                   <div className="space-y-10">
                         <a href={`tel:${siteContent.contact.phone.replace(/\D/g, '')}`} className="flex items-center space-x-6 group cursor-pointer transition-all hover-lift">
                            <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-white group-hover:bg-brand-green-mid group-hover:border-white/30 transition-all duration-300">
                                <Phone size={24} />
                            </div>
                            <span className="text-2xl font-serif text-white group-hover:text-brand-gold transition-colors">{siteContent.contact.phone}</span>
                        </a>
                        
                        <a href={`mailto:${siteContent.contact.email}`} className="flex items-center space-x-6 group cursor-pointer transition-all hover-lift">
                            <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-white group-hover:bg-brand-green-mid group-hover:border-white/30 transition-all duration-300">
                                <Mail size={24} />
                            </div>
                            <span className="text-2xl font-serif text-white group-hover:text-brand-gold transition-colors">{siteContent.contact.email}</span>
                        </a>

                        <div className="flex items-center space-x-6 group cursor-pointer">
                            <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-white group-hover:bg-white/20 transition-all duration-300">
                                <MapPin size={24} />
                            </div>
                            <span className="text-2xl font-serif text-white max-w-xs">{siteContent.contact.address}</span>
                        </div>
                   </div>

                   <div className="pt-12 block">
                      <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-white/30 mb-6">Visiting Hours</h4>
                      <div className="space-y-3 text-sm text-white/50 leading-relaxed font-light tracking-wide">
                        <p>Tuesday – Saturday: 10:00 AM – 4:00 PM</p>
                        <p>Sunday – Monday: By appointment only</p>
                      </div>
                   </div>
                </div>

                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="glass-card p-12 rounded-[2.5rem] shadow-2xl relative overflow-hidden"
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
                    
                    {status === 'success' ? (
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="relative z-10 h-full flex flex-col items-center justify-center text-center space-y-6 py-12"
                        >
                            <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center text-white mb-4">
                                <CheckCircle2 size={40} className="text-white" />
                            </div>
                            <h3 className="text-3xl font-serif text-white">Thank You</h3>
                            <p className="text-white/60 max-w-sm">Your inquiry has been received. Our events team will reach out to you within 24 hours.</p>
                            <button 
                                onClick={() => setStatus('idle')}
                                className="px-8 py-3 rounded-full border border-white/20 text-[10px] uppercase tracking-widest text-white hover:bg-white hover:text-brand-green-dark transition-all duration-300 btn-hover"
                            >
                                Send another message
                            </button>
                        </motion.div>
                    ) : (
                        <form className="relative z-10 space-y-8" onSubmit={handleSubmit}>
                            {error && (
                                <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-xs text-center">
                                    {error}
                                </div>
                            )}
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-3">
                                    <label className="text-[9px] uppercase tracking-[0.3em] font-semibold text-white/40">First Name</label>
                                    <input 
                                        type="text" 
                                        name="firstName"
                                        value={formData.firstName}
                                        onChange={handleChange}
                                        className="w-full bg-white/5 border-b border-white/10 px-0 py-4 text-sm text-white focus:outline-none focus:border-white transition-colors placeholder:text-white/20" 
                                        placeholder="John" 
                                        required
                                    />
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[9px] uppercase tracking-[0.3em] font-semibold text-white/40">Last Name</label>
                                    <input 
                                        type="text" 
                                        name="lastName"
                                        value={formData.lastName}
                                        onChange={handleChange}
                                        className="w-full bg-white/5 border-b border-white/10 px-0 py-4 text-sm text-white focus:outline-none focus:border-white transition-colors placeholder:text-white/20" 
                                        placeholder="Doe" 
                                    />
                                </div>
                            </div>

                            <div className="space-y-3">
                                <label className="text-[9px] uppercase tracking-[0.3em] font-semibold text-white/40">Email Address</label>
                                <input 
                                    type="email" 
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full bg-white/5 border-b border-white/10 px-0 py-4 text-sm text-white focus:outline-none focus:border-white transition-colors placeholder:text-white/20" 
                                    placeholder="john@example.com" 
                                    required
                                />
                            </div>

                            <div className="space-y-3">
                                <label className="text-[9px] uppercase tracking-[0.3em] font-semibold text-white/40">Expected Date (Optional)</label>
                                <input 
                                    type="date" 
                                    name="date"
                                    value={formData.date}
                                    onChange={handleChange}
                                    className="w-full bg-white/5 border-b border-white/10 px-0 py-4 text-sm text-white focus:outline-none focus:border-white transition-colors" 
                                />
                            </div>

                            <div className="space-y-3">
                                <label className="text-[9px] uppercase tracking-[0.3em] font-semibold text-white/40">Inquiry Details</label>
                                <textarea 
                                    name="message"
                                    rows={4} 
                                    value={formData.message}
                                    onChange={handleChange}
                                    className="w-full bg-white/5 border-b border-white/10 px-0 py-4 text-sm text-white focus:outline-none focus:border-white transition-colors resize-none placeholder:text-white/20" 
                                    placeholder="Tell us about your dream day..." 
                                    required
                                />
                            </div>

                            <button 
                                type="submit"
                                disabled={status === 'submitting'}
                                className="w-full bg-white text-brand-green-dark py-5 rounded-xl text-[10px] uppercase tracking-[0.3em] font-bold flex items-center justify-center space-x-4 hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all duration-500 disabled:opacity-50 disabled:cursor-not-wait btn-hover"
                            >
                                {status === 'submitting' ? (
                                    <div className="w-4 h-4 border-2 border-brand-green-dark border-t-transparent rounded-full animate-spin" />
                                ) : (
                                    <>
                                        <Send size={14} />
                                        <span>Inquire Now</span>
                                    </>
                                )}
                            </button>
                        </form>
                    )}
                </motion.div>
            </section>
        </div>
    );
};
