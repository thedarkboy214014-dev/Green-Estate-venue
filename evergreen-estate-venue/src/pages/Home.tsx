import { Hero } from '../components/Hero';
import { siteContent } from '../content';
import { motion } from 'motion/react';
import { Heart, Wine, Sparkles, Calendar, ArrowRight } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const iconMap = {
  Heart,
  Wine,
  Sparkles,
  Calendar,
};

export const Home = () => {
  return (
    <div id="home-page">
      <Hero 
        title={siteContent.home.heroTitle}
        subtitle={siteContent.home.heroSubtitle}
        videoUrl={siteContent.home.heroVideoUrl}
        isLarge={true}
      />

      {/* Intro Section */}
      <section className="py-32 px-6 mesh-gradient relative overflow-hidden">
        <div className="absolute inset-0 bg-black/40 pointer-events-none" />
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center relative z-10">
          <motion.div
             initial={{ opacity: 0, y: 50 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
             className="glass-card p-12 rounded-[2.5rem] space-y-8"
          >
            <h3 className="text-[10px] uppercase tracking-[0.4em] font-semibold text-white/50 border-white/20">The Vision</h3>
            <h2 className="text-4xl md:text-5xl leading-[1.1] font-serif text-white">
              A Setting as <br/><span className="italic font-light text-white/70">Unforgettable</span> as Your Love.
            </h2>
            <p className="text-white/60 leading-relaxed text-sm tracking-wide">
              Nestled in the heart of the valley, our estate offers a curated blend of historic architecture and breathtaking natural beauty. From our ancient oak groves to the modern elegance of our Grand Pavilion, we provide the perfect backdrop for your most precious moments.
            </p>
            <NavLink 
              to="/about" 
              className="inline-flex items-center space-x-3 text-[10px] uppercase tracking-[0.25em] font-semibold text-white group hover-brighten"
            >
              <span className="border-b border-white/40 group-hover:border-white group-hover:tracking-[0.3em] transition-all pb-1">Discover Our Story</span>
              <ArrowRight size={14} className="text-white/40 group-hover:translate-x-1 transition-transform" />
            </NavLink>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative rounded-[2.5rem] overflow-hidden border border-white/10"
          >
            <img 
              src="https://picsum.photos/seed/venue-intro-dark/1000/1250" 
              alt="Venue View" 
              className="w-full h-full object-cover grayscale-[40%] brightness-75 hover:grayscale-0 hover:brightness-100 transition-all duration-1000" 
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </section>

      {/* Services Highlight */}
      <section className="bg-brand-green-dark py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24 space-y-4">
            <h3 className="text-[10px] uppercase tracking-[0.4em] font-semibold text-white/40">Our Offerings</h3>
            <h2 className="text-5xl font-serif text-white tracking-tight">The Evergreen Experience</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {siteContent.services.map((service, index) => {
              const Icon = iconMap[service.icon as keyof typeof iconMap] || Heart;
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-card p-8 rounded-3xl space-y-6 hover:bg-white/[0.15] transition-all duration-500 hover-lift cursor-pointer group"
                >
                  <div className="w-12 h-12 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-white group-hover:border-white/40 transition-colors">
                    <Icon size={20} />
                  </div>
                  <div className="space-y-3">
                    <h4 className="text-lg font-serif text-white group-hover:text-brand-gold transition-colors">{service.title}</h4>
                    <p className="text-xs text-white/50 leading-relaxed tracking-wide">
                      {service.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="text-center mt-20">
             <NavLink 
              to="/services" 
              className="inline-flex px-12 py-4 rounded-full bg-white/5 border border-white/20 text-[10px] uppercase tracking-[0.3em] font-semibold hover:bg-white hover:text-brand-green-dark transition-all duration-500 btn-hover"
            >
              Explore Full Collection
            </NavLink>
          </div>
        </div>
      </section>

      {/* Parallax Image / Quote Section */}
      <section className="relative h-[60vh] flex items-center justify-center text-center px-6 overflow-hidden">
        <img 
            src="https://picsum.photos/seed/quote/1920/1200" 
            className="absolute inset-0 w-full h-full object-cover opacity-80" 
            referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-brand-dark/40" />
        <div className="relative z-10 max-w-3xl">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-white text-2xl md:text-4xl font-serif italic leading-relaxed"
          >
            "A breathtaking property that felt like a hidden paradise. Our drone video captured the magic of the estate perfectly."
          </motion.p>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            className="w-20 h-[1px] bg-brand-gold mx-auto mt-8"
          />
          <p className="text-white/60 text-xs uppercase tracking-widest mt-6">— Emily & Michael, Spring 2025</p>
        </div>
      </section>

      {/* Final Action CTA */}
      <section className="py-32 px-6 bg-brand-green-dark border-t border-white/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/[0.03] rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3" />
        <div className="max-w-4xl mx-auto text-center space-y-12 relative z-10">
          <div className="space-y-4">
            <h3 className="text-[10px] uppercase tracking-[0.4em] font-semibold text-white/40">Next Steps</h3>
            <h2 className="text-4xl md:text-6xl font-serif text-white tracking-tight uppercase leading-[0.9]">
              Begin Your <br/><span className="italic font-light opacity-80">Forever</span> at Evergreen
            </h2>
          </div>
          <p className="text-white/50 text-sm md:text-lg font-light tracking-wide leading-loose">
            Limited dates remain for 2025 and 2026. Reach out today to schedule your private curated tour of our 50-acre coastal estate.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 pt-4">
            <NavLink 
              to="/contact" 
              className="w-full md:w-auto px-12 py-5 rounded-xl bg-white text-brand-green-dark text-[10px] uppercase tracking-[0.3em] font-bold hover:shadow-2xl hover:scale-105 transition-all duration-500 btn-hover"
            >
              Inquire Now
            </NavLink>
            <NavLink 
              to="/photos" 
              className="w-full md:w-auto px-12 py-5 rounded-xl border border-white/20 text-white text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-white/5 transition-all duration-500 btn-hover hover-brighten"
            >
              View Gallery
            </NavLink>
          </div>
        </div>
      </section>
    </div>
  );
};
