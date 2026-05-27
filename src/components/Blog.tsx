import { Clock, Calendar, ArrowRight } from 'lucide-react';

interface BlogProps {
  onReadFeatured: () => void;
}

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  category: string;
  readTime: string;
  date: string;
}

export default function Blog({ onReadFeatured }: BlogProps) {
  const posts: BlogPost[] = [
    {
      id: 1,
      title: 'San Francisco Real Estate Market Outlook Q2 2026',
      excerpt: 'Discover the latest trends shaping the Bay Area luxury market and what they mean for buyers and sellers.',
      image: 'https://images.unsplash.com/photo-1460472178825-e5240623afd5?q=80&w=1000&auto=format&fit=crop',
      category: 'Market Analysis',
      readTime: '6 min',
      date: '4/27/2026'
    },
    {
      id: 2,
      title: 'Top 5 Home Staging Tips for Maximum Sale Price',
      excerpt: 'Transform your property with these professional staging strategies that attract premium buyers.',
      image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=1000&auto=format&fit=crop',
      category: 'Seller Tips',
      readTime: '4 min',
      date: 'Oct 5, 2025'
    },
    {
      id: 3,
      title: 'Pacific Heights: A Neighborhood Guide',
      excerpt: 'Everything you need to know about living in one of San Francisco\'s most prestigious neighborhoods.',
      image: 'https://images.unsplash.com/photo-1555636222-cae831e670b3?q=80&w=1000&auto=format&fit=crop',
      category: 'Neighborhoods',
      readTime: '8 min',
      date: 'Sep 28, 2025'
    },
    {
      id: 4,
      title: 'First-Time Homebuyer\'s Guide to SF',
      excerpt: 'Navigate the complexities of buying your first home in San Francisco with confidence.',
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1000&auto=format&fit=crop',
      category: 'Buyer Guide',
      readTime: '10 min',
      date: 'Sep 20, 2025'
    }
  ];

  const featuredPost = posts[0];
  const regularPosts = posts.slice(1);

  return (
    <section id="blog" className="py-24 bg-slate-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl text-white mb-4">
            Market <span className="text-amber-400">Insights</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Expert analysis and local knowledge to keep you informed
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="lg:col-span-2 group relative rounded-2xl overflow-hidden shadow-2xl hover:shadow-amber-500/20 transition-all duration-500">
            <div className="relative h-96 lg:h-[500px] overflow-hidden">
              <img
                src={featuredPost.image}
                alt={featuredPost.title}
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent"></div>
            </div>

            <div className="absolute inset-0 flex flex-col justify-end p-8 lg:p-12">
              <div className="inline-block w-fit px-4 py-2 bg-amber-500 text-white text-sm font-semibold rounded-full mb-4">
                {featuredPost.category}
              </div>
              <h3 className="font-serif text-3xl lg:text-5xl text-white mb-4 leading-tight">
                {featuredPost.title}
              </h3>
              <p className="text-gray-200 text-lg mb-6 max-w-3xl leading-relaxed">
                {featuredPost.excerpt}
              </p>
              <div className="flex items-center gap-6 text-gray-300 mb-6">
                <div className="flex items-center gap-2">
                  <Calendar size={18} />
                  <span>{featuredPost.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={18} />
                  <span>{featuredPost.readTime} read</span>
                </div>
              </div>
              <button
                onClick={onReadFeatured}
                className="flex items-center gap-2 text-amber-400 font-semibold text-lg group-hover:gap-4 transition-all"
              >
                Read Full Article
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {regularPosts.map((post) => (
            <div
              key={post.id}
              className="group bg-slate-800 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-amber-500 text-white text-xs font-semibold rounded-full">
                    {post.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-serif text-xl text-white mb-3 leading-tight group-hover:text-amber-400 transition-colors">
                  {post.title}
                </h3>
                <p className="text-gray-400 mb-4 leading-relaxed">
                  {post.excerpt}
                </p>
                <div className="flex items-center gap-4 text-gray-500 text-sm mb-4">
                  <div className="flex items-center gap-1">
                    <Calendar size={14} />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={14} />
                    <span>{post.readTime}</span>
                  </div>
                </div>
                <button className="flex items-center gap-2 text-amber-400 font-semibold group-hover:gap-3 transition-all">
                  Read More
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
