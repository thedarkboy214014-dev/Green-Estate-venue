import { motion } from 'motion/react';

interface HeroProps {
  title: string;
  subtitle?: string;
  videoUrl?: string;
  imageUrl?: string;
  isLarge?: boolean;
}

export const Hero = ({ title, subtitle, videoUrl, imageUrl, isLarge = false }: HeroProps) => {
  return (
    <section 
      id="hero"
      className={`relative overflow-hidden flex items-center justify-center text-center px-6 ${isLarge ? 'h-[92vh]' : 'h-[60vh]'}`}
    >
      {/* Background with mesh gradient fallback */}
      <div className="absolute inset-0 z-0 mesh-gradient">
        {videoUrl ? (
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-60 mix-blend-overlay"
            src={videoUrl}
          />
        ) : (
          <img
            src={imageUrl || "https://picsum.photos/seed/venue-frosted/1920/1080"}
            alt={title}
            className="w-full h-full object-cover opacity-50 mix-blend-multiply"
            referrerPolicy="no-referrer"
          />
        )}
        {/* Decorative Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-green-dark/20 to-brand-green-dark" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center">
        {isLarge && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 px-5 py-1.5 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm"
          >
            <span className="text-white/70 text-[10px] uppercase tracking-[0.4em] font-medium">Est. 1924 • Virginia Beach</span>
          </motion.div>
        )}

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className={`text-white leading-[1] font-serif ${isLarge ? 'text-6xl md:text-[92px]' : 'text-5xl md:text-7xl'}`}
        >
          {isLarge ? (
            <>
              Your Journey <br />
              <span className="italic font-light opacity-80">Begins Here</span>
            </>
          ) : title}
        </motion.h1>
        
        {subtitle && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 1 }}
            className="text-white/70 text-sm md:text-lg max-w-2xl mx-auto font-light tracking-[0.05em] leading-loose mt-8"
          >
            {subtitle}
          </motion.p>
        )}

        {isLarge && (
           <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="mt-12 flex items-center gap-5 group cursor-pointer"
          >
            <div className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-2xl border border-white/30 flex items-center justify-center transition-all group-hover:bg-white group-hover:scale-110 group-hover:border-white animate-pulse group-hover:animate-none">
              <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[12px] border-l-white border-b-[8px] border-b-transparent ml-1 group-hover:border-l-brand-green-dark transition-colors" />
            </div>
            <div className="text-left">
              <p className="text-white/90 text-[10px] uppercase tracking-widest font-semibold">Drone Tour</p>
              <p className="text-white/40 text-[9px] tracking-tight">Experience our 50-acre grounds</p>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};
