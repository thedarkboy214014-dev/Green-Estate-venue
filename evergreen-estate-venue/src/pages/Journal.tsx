
import { useEffect, useState } from 'react';
import { Hero } from '../components/Hero';
import { SectionHeader } from '../components/SectionHeader';
import { wordpressService, WPPost } from '../services/wordpress';
import { motion } from 'motion/react';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { NavLink } from 'react-router-dom';

export const Journal = () => {
  const [posts, setPosts] = useState<WPPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      const data = await wordpressService.getPosts();
      setPosts(data);
      setLoading(false);
    };
    fetchPosts();
  }, []);

  return (
    <div id="journal-page">
      <Hero 
        title="The Journal" 
        subtitle="Stories, inspiration, and updates from the estate"
        imageUrl="https://picsum.photos/seed/journal/1920/1080" 
      />
      
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeader 
            label="Latest News" 
            title="Stories from Evergreen" 
          />

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-20">
              {[1, 2, 3].map(i => (
                <div key={i} className="animate-pulse space-y-6">
                  <div className="aspect-[4/5] bg-white/5 rounded-[2rem]" />
                  <div className="h-4 w-24 bg-white/10 rounded" />
                  <div className="h-8 w-full bg-white/10 rounded" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-20">
              {posts.map((post, index) => {
                const featuredImage = post._embedded?.['wp:featuredmedia']?.[0]?.source_url;
                const date = new Date(post.date).toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric'
                });

                return (
                  <motion.article
                    key={post.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.8 }}
                    viewport={{ once: true }}
                    className="group"
                  >
                    <NavLink to={`/journal/${post.slug}`} className="block space-y-8 hover-brighten">
                      <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] shadow-xl group-hover:shadow-3xl transition-all duration-700">
                        <img 
                          src={featuredImage || `https://picsum.photos/seed/${post.id}/800/1000`} 
                          alt={post.title.rendered}
                          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                        <div className="absolute top-8 left-8 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1">
                            <span className="px-5 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[8px] uppercase tracking-widest text-white font-bold group-hover:bg-white group-hover:text-brand-green-dark transition-all">
                                Estate News
                            </span>
                        </div>
                      </div>

                      <div className="space-y-4 px-2">
                        <div className="flex items-center space-x-4 text-[9px] uppercase tracking-widest text-white/40 font-semibold group-hover:text-white/60 transition-colors">
                          <span className="flex items-center space-x-2">
                            <Calendar size={10} />
                            <span>{date}</span>
                          </span>
                        </div>
                        <h3 
                          className="text-2xl font-serif text-white group-hover:text-brand-gold group-hover:translate-x-1 transition-all duration-500"
                          dangerouslySetInnerHTML={{ __html: post.title.rendered }}
                        />
                        <div 
                          className="text-white/40 text-sm font-light leading-relaxed line-clamp-3 group-hover:text-white/60 transition-colors"
                          dangerouslySetInnerHTML={{ __html: post.excerpt.rendered }}
                        />
                        <div className="flex items-center space-x-2 text-[9px] uppercase tracking-[0.3em] font-bold text-white group-hover:translate-x-4 transition-all duration-700">
                          <span className="group-hover:tracking-[0.5em] transition-all">Read Story</span>
                          <ArrowRight size={12} className="group-hover:translate-x-2 transition-transform" />
                        </div>
                      </div>
                    </NavLink>
                  </motion.article>
                );
              })}
            </div>
          )}

          {!loading && posts.length === 0 && (
            <div className="text-center py-20 bg-white/5 rounded-[3rem] border border-white/5">
              <p className="text-white/40 font-light italic">More stories coming soon...</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
