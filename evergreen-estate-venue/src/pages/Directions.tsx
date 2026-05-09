import { Hero } from '../components/Hero';
import { siteContent } from '../content';
import { SectionHeader } from '../components/SectionHeader';
import { MapPin, Plane, Car } from 'lucide-react';

export const Directions = () => {
    return (
        <div id="directions-page">
            <Hero title="How to Find Us" imageUrl="https://picsum.photos/seed/directions/1920/1080" />
            
            <section className="py-24 px-6 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
               <div>
                  <SectionHeader label="Location" title="Journey to Evergreen" />
                  <p className="text-white/50 leading-relaxed mb-12 font-light tracking-wide">
                     {siteContent.directions.description}
                  </p>
                  
                  <div className="space-y-12">
                     <div className="flex space-x-8">
                        <div className="shrink-0 w-16 h-16 glass-card rounded-2xl flex items-center justify-center text-white">
                           <Car size={24} />
                        </div>
                        <div className="space-y-3">
                           <h4 className="text-2xl font-serif text-white">By Car</h4>
                           <p className="text-sm text-white/40 leading-relaxed font-light tracking-wide">
                              Take exit 6 from I-264 E toward Independence Blvd. Follow signs for Parks Avenue near the oceanfront. Our entrance is marked by two large stone pillars and a white fence.
                           </p>
                        </div>
                     </div>

                     <div className="flex space-x-8">
                        <div className="shrink-0 w-16 h-16 glass-card rounded-2xl flex items-center justify-center text-white">
                           <Plane size={24} />
                        </div>
                        <div className="space-y-3">
                           <h4 className="text-2xl font-serif text-white">By Air</h4>
                           <p className="text-sm text-white/40 leading-relaxed font-light tracking-wide">
                              The nearest major airport is Norfolk International Airport (ORF), approximately 25 minutes west of the estate.
                           </p>
                        </div>
                     </div>

                     <div className="p-10 glass-card rounded-[2.5rem] space-y-4">
                        <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-white/30">The Address</h4>
                        <div className="flex items-start space-x-4 text-white">
                           <MapPin size={20} className="mt-1 text-white/40 shadow-sm" />
                           <p className="text-lg font-serif">{siteContent.contact.address}</p>
                               <a 
                                   href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(siteContent.contact.address)}`}
                                   target="_blank"
                                   rel="noreferrer"
                                   className="inline-block px-8 py-3 rounded-full border border-white/20 text-[9px] uppercase tracking-widest font-bold hover:bg-white hover:text-brand-green-dark transition-all mt-4"
                               >
                                   Get Directions
                               </a>
                        </div>
                     </div>
                  </div>
               </div>

               <div className="h-[650px] w-full glass-card rounded-[3rem] shadow-2xl overflow-hidden grayscale brightness-75 hover:grayscale-0 hover:brightness-100 transition-all duration-1000 border-white/5">
                  <iframe 
                    src={siteContent.directions.mapUrl} 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0, opacity: 0.8 }} 
                    allowFullScreen={true} 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                  />
               </div>
            </section>
        </div>
    );
};
