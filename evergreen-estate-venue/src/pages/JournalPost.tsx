
import { useEffect, useState } from 'react';
import { useParams, NavLink } from 'react-router-dom';
import { wordpressService, WPPost } from '../services/wordpress';
import { Hero } from '../components/Hero';
import { ArrowLeft, Calendar, Tag } from 'lucide-react';
import { motion } from 'motion/react';

export const JournalPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<WPPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      if (slug) {
        const data = await wordpressService.getPostBySlug(slug);
        setPost(data);
      }
      setLoading(false);
    };
    fetchPost();
  }, [slug]);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-brand-green-dark">
        <div className="w-12 h-12 border-4 border-white/20 border-t-white rounded-full animate-spin" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-brand-green-dark text-white space-y-8">
        <h2 className="text-4xl font-serif">Story Not Found</h2>
        <NavLink to="/journal" className="px-8 py-3 rounded-full border border-white/20 text-[10px] uppercase tracking-widest hover:bg-white hover:text-brand-green-dark transition-all">
          Return to Journal
        </NavLink>
      </div>
    );
  }

  const featuredImage = post._embedded?.['wp:featuredmedia']?.[0]?.source_url;
  const date = new Date(post.date).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <div id="post-page">
      <Hero 
        title="" 
        imageUrl={featuredImage || "https://picsum.photos/seed/post/1920/1080"} 
        isLarge={false}
      />
      
      <main className="relative -mt-32 z-10 max-w-4xl mx-auto px-6 pb-32">
        <motion.article 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="glass-card p-8 md:p-20 rounded-[3rem] shadow-2xl space-y-12"
        >
          <NavLink 
            to="/journal" 
            className="inline-flex items-center space-x-3 text-[9px] uppercase tracking-[0.3em] font-bold text-white/40 hover:text-white transition-colors group"
          >
            <ArrowLeft size={12} className="group-hover:-translate-x-1 transition-transform" />
            <span>Journal</span>
          </NavLink>

          <header className="space-y-6">
            <div className="flex items-center space-x-6">
               <span className="flex items-center space-x-2 text-[9px] uppercase tracking-widest text-white/40 font-bold">
                 <Calendar size={12} />
                 <span>{date}</span>
               </span>
               {post._embedded?.['wp:term']?.[0]?.[0] && (
                 <span className="flex items-center space-x-2 text-[9px] uppercase tracking-widest text-white/40 font-bold">
                   <Tag size={12} />
                   <span>{post._embedded['wp:term'][0][0].name}</span>
                 </span>
               )}
            </div>
            <h1 
              className="text-4xl md:text-6xl font-serif text-white leading-[1.1]"
              dangerouslySetInnerHTML={{ __html: post.title.rendered }}
            />
          </header>

          <div 
            className="prose prose-invert prose-brand-journal max-w-none 
              text-white/70 text-lg font-light leading-relaxed tracking-wide
              [&>p]:mb-8 [&>h2]:text-3xl [&>h2]:font-serif [&>h2]:text-white [&>h2]:mt-16 [&>h2]:mb-8
              [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:mb-8
              [&>blockquote]:border-l-4 [&>blockquote]:border-white/10 [&>blockquote]:pl-8 [&>blockquote]:italic [&>blockquote]:text-white/40
              [&>img]:rounded-[2rem] [&>img]:my-12 [&>img]:shadow-2xl"
            dangerouslySetInnerHTML={{ __html: post.content.rendered }}
          />
        </motion.article>
      </main>
    </div>
  );
};
