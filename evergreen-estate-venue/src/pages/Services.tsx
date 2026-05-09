import { Hero } from '../components/Hero';
import { siteContent } from '../content';
import { SectionHeader } from '../components/SectionHeader';
import { Heart, Wine, Sparkles, Calendar, Music, Camera, Coffee, Utensils } from 'lucide-react';
import { motion } from 'motion/react';
import { NavLink } from 'react-router-dom';

const iconMap: any = {
  Heart, Wine, Sparkles, Calendar, Music, Camera, Coffee, Utensils
};

export const Services = () => {
  const extendedServices = [
    ...siteContent.services,
    { title: "Music & Entertainment", description: "Integrated sound systems and premium vendor recommendations.", icon: "Music" },
    { title: "Preferred Photography", description: "Our property is optimized for the best angles and heights.", icon: "Camera" },
    { title: "Catering Coordination", description: "Expert logistical support for your culinary team.", icon: "Utensils" },
    { title: "Morning Prep", description: "Early access and refreshments for your wedding morning.", icon: "Coffee" },
  ];

  return (
    <div id="services-page">
      <Hero title="Venue Services" imageUrl="https://picsum.photos/seed/services/1920/1080" />
      
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <SectionHeader label="Everything You Need" title="Full-service excellence" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-20">
          {extendedServices.map((service, index) => {
            const Icon = iconMap[service.icon] || Heart;
            return (
              <motion.div 
                key={service.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="flex space-x-8 group"
              >
                <div className="shrink-0 w-20 h-20 glass-card rounded-2xl flex items-center justify-center text-white group-hover:bg-white/20 group-hover:scale-110 transition-all duration-500">
                  <Icon size={28} />
                </div>
                <div className="space-y-3">
                  <h4 className="text-2xl font-serif text-white group-hover:text-brand-gold transition-colors">{service.title}</h4>
                  <p className="text-white/40 text-sm leading-relaxed max-w-md font-light tracking-wide">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* Packages Section */}
      <section className="bg-white/5 py-32 px-6 border-t border-white/5 mesh-gradient">
        <div className="max-w-7xl mx-auto">
           <SectionHeader label="Investment" title="Curation Packages" className="text-center flex flex-col items-center" />
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {[
                { name: "Day of Elegance", price: "Starting at $4,500", items: ["12 Hour Venue Access", "Ceremony Site", "Reception Pavilion", "Bridal Suites"] },
                { name: "Weekend Estate", price: "Starting at $8,000", items: ["Full Weekend Access", "Rehearsal Dinner Site", "Full Ceremony & Reception", "Early Setup Access"] },
                { name: "Custom Collection", price: "Consultation Required", items: ["Tailored Timelines", "Expanded Guest Lists", "Multi-site Ceremonies", "Private Tours"] }
              ].map(pkg => (
                <div key={pkg.name} className="glass-card p-12 rounded-[2.5rem] flex flex-col items-center text-center space-y-8 hover:bg-white/20 transition-all duration-700 group hover-lift">
                   <h3 className="text-[10px] uppercase tracking-[0.4em] text-white/50 font-semibold group-hover:text-white transition-colors">{pkg.name}</h3>
                   <p className="font-serif text-3xl text-white group-hover:scale-110 transition-transform duration-500">{pkg.price}</p>
                   <div className="w-12 h-[1px] bg-white/20 group-hover:w-24 transition-all duration-500" />
                   <ul className="space-y-4 text-xs text-white/40 font-light tracking-[0.05em] pb-10">
                     {pkg.items.map(item => <li key={item} className="group-hover:text-white/60 transition-colors">{item}</li>)}
                   </ul>
                   <NavLink 
                     to="/contact"
                     className="mt-auto px-10 py-4 rounded-full bg-white text-brand-green-dark text-[10px] uppercase tracking-[0.25em] font-bold hover:bg-white/90 transition-all shadow-xl text-center btn-hover"
                   >
                     Enquire Now
                   </NavLink>
                </div>
              ))}
           </div>
        </div>
      </section>
    </div>
  );
};
