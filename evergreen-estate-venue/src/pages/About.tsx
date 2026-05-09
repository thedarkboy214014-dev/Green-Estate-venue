import { Hero } from '../components/Hero';
import { siteContent } from '../content';
import { SectionHeader } from '../components/SectionHeader';

export const About = () => {
  return (
    <div id="about-page">
      <Hero title={siteContent.about.title} imageUrl="https://picsum.photos/seed/about-hero/1920/1080" />
      
      <section className="py-24 px-6 max-w-5xl mx-auto text-center">
        <SectionHeader 
            label="History & Passion" 
            title="The Heart of Evergreen Estate" 
            className="flex flex-col items-center"
        />
        <div className="space-y-10 text-white/60 leading-relaxed text-lg max-w-3xl mx-auto font-light tracking-wide">
          <p>{siteContent.about.description}</p>
          <p>
            What began as a private family orchard has evolved into a high-end destination for couples seeking a connection to nature without sacrificing luxury. Every path on our property was laid with care, and every terrace was built to catch the perfect golden hour light for photography.
          </p>
          <p>
            When you choose Evergreen, you aren't just booking a venue; you are becoming part of our storied history. We take pride in our "drone-ready" property, offering expansive views that look just as good from the air as they do from the ground.
          </p>
        </div>
      </section>

      <section className="bg-white/5 py-32 px-6 overflow-hidden border-y border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
           <div className="relative aspect-video glass-card rounded-3xl overflow-hidden">
              <img 
                src="https://picsum.photos/seed/vintage-dark/800/450" 
                className="w-full h-full object-cover opacity-40 grayscale" 
                alt="Vintage View"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white/5 font-serif text-8xl uppercase tracking-[0.2em] hidden lg:block">EST. 1924</span>
              </div>
           </div>
           <div className="space-y-8">
              <h3 className="text-[10px] uppercase tracking-[0.4em] text-white/40 font-semibold">Our Vision</h3>
              <h2 className="text-5xl font-serif text-white">Committed to Timeless Moments</h2>
              <p className="text-white/50 leading-relaxed tracking-wide font-light">
                We believe that weddings are the beginning of a magnificent journey. Our mission is to provide an environment that honors that journey—a place where families can gather, memories can be forged, and beauty is found in every leaf and stone.
              </p>
           </div>
        </div>
      </section>
    </div>
  );
};
