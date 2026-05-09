
export interface WPPost {
  id: number;
  date: string;
  title: { rendered: string };
  content: { rendered: string };
  excerpt: { rendered: string };
  slug: string;
  _embedded?: {
    'wp:featuredmedia'?: Array<{
      source_url: string;
      alt_text: string;
    }>;
    'wp:term'?: Array<Array<{
      name: string;
    }>>;
  };
}

const WP_URL = import.meta.env.VITE_WORDPRESS_URL || 'https://public-api.wordpress.com/wp/v2/sites/en.blog.wordpress.com';

export const wordpressService = {
  async getPosts(limit = 6): Promise<WPPost[]> {
    try {
      const response = await fetch(`${WP_URL}/posts?_embed&per_page=${limit}`);
      if (!response.ok) throw new Error('Failed to fetch WordPress posts');
      return await response.json();
    } catch (error) {
      console.error('Wordpress Error:', error);
      return [];
    }
  },

  async getPostBySlug(slug: string): Promise<WPPost | null> {
    try {
      const response = await fetch(`${WP_URL}/posts?_embed&slug=${slug}`);
      if (!response.ok) throw new Error('Failed to fetch WordPress post');
      const posts = await response.json();
      return posts.length > 0 ? posts[0] : null;
    } catch (error) {
      console.error('Wordpress Error:', error);
      return null;
    }
  }
};
