import { Hero } from '../components/Hero';
import { siteContent } from '../content';
import { SectionHeader } from '../components/SectionHeader';
import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { NavLink } from 'react-router-dom';

export const FAQ = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <div id="faq-page">
            <Hero title="Frequently Asked Questions" imageUrl="https://picsum.photos/seed/faq/1920/1080" />
            
            <section className="py-24 px-6 max-w-4xl mx-auto">
                <SectionHeader label="Need to Know" title="Common Inquiries" className="text-center flex flex-col items-center" />
                
                <div className="space-y-6">
                    {siteContent.faqs.map((faq, index) => (
                        <div 
                            key={index} 
                            className="glass-card rounded-2xl overflow-hidden px-8 border-white/5"
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                className="w-full py-8 flex justify-between items-center text-left group"
                            >
                                <span className={`font-serif text-xl md:text-2xl transition-colors ${openIndex === index ? 'text-white' : 'text-white/60 group-hover:text-white'}`}>
                                    {faq.question}
                                </span>
                                <ChevronDown 
                                    size={20} 
                                    className={`text-white/30 transition-transform duration-300 ${openIndex === index ? 'rotate-180 text-white' : ''}`} 
                                />
                            </button>
                            <motion.div
                                initial={false}
                                animate={{ height: openIndex === index ? 'auto' : 0, opacity: openIndex === index ? 1 : 0 }}
                                transition={{ duration: 0.3, ease: "easeInOut" }}
                                className="overflow-hidden"
                            >
                                <p className="pb-10 text-white/50 shrink-0 text-sm leading-loose max-w-3xl font-light tracking-wide">
                                    {faq.answer}
                                </p>
                            </motion.div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="bg-white/5 border-t border-white/5 py-32 px-6 text-center mesh-gradient relative">
                <div className="absolute inset-0 bg-black/40" />
                <div className="relative z-10 max-w-2xl mx-auto space-y-10 group">
                    <h2 className="text-4xl md:text-5xl font-serif text-white leading-tight">Still have <br/><span className="italic font-light opacity-80">questions?</span></h2>
                    <p className="text-white/50 text-sm tracking-wide font-light">Our dedicated event team is here to help you navigate every detail of your special day.</p>
                    <NavLink 
                        to="/contact"
                        className="inline-block px-12 py-4 rounded-full bg-white text-brand-green-dark text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-white/90 transition-all shadow-xl"
                    >
                        Schedule an Inquiry
                    </NavLink>
                </div>
            </section>
        </div>
    );
};
