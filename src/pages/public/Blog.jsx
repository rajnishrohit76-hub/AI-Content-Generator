import { motion } from 'framer-motion';
import { RiArrowRightLine, RiTimeLine } from 'react-icons/ri';
import PublicNavbar from '../../components/layout/PublicNavbar';
import PublicFooter from '../../components/layout/PublicFooter';

const Blog = () => {
  const featuredPost = {
    title: "The Future of AI in Content Creation: What to Expect in 2026",
    excerpt: "Discover how the latest advancements in generative AI are transforming the way marketing teams produce content at scale, moving from simple text generation to entirely autonomous content workflows.",
    date: "March 28, 2026",
    readTime: "8 min read",
    category: "Industry Trends",
    image: "/blog-hero.png"
  };

  const posts = [
    {
      title: "How to Build a High-Converting Email Sequence with AI",
      excerpt: "Step-by-step guide on utilizing our conversational models to craft engaging drip campaigns that actually convert. Learn the prompts that drive a 40% open rate.",
      date: "March 25, 2026",
      readTime: "5 min read",
      category: "Tutorials",
      gradient: "from-blue-500/20 to-cyan-500/20",
      accent: "text-blue-500 dark:text-cyan-400"
    },
    {
      title: "Introducing the New Long-Form Article Generator",
      excerpt: "We're thrilled to announce our latest feature update. Here's everything you need to know about seamlessly producing 3,000+ word essays without losing coherence.",
      date: "March 20, 2026",
      readTime: "4 min read",
      category: "Product Updates",
      gradient: "from-purple-500/20 to-pink-500/20",
      accent: "text-purple-500 dark:text-pink-400"
    },
    {
      title: "SEO Best Practices for AI-Generated Content",
      excerpt: "Does Google penalize AI text? The short answer is no, if done right. Read our comprehensive analysis on maintaining high search rankings with assisted writing.",
      date: "March 15, 2026",
      readTime: "7 min read",
      category: "Marketing Strategies",
      gradient: "from-green-500/20 to-emerald-500/20",
      accent: "text-green-600 dark:text-emerald-400"
    },
    {
      title: "Defining Your Brand Voice Profile",
      excerpt: "Stop sounding like a robot. Here is how you can effectively train our models to mimic your unique brand tone, vocabulary, and stylistic preferences perfectly.",
      date: "March 10, 2026",
      readTime: "6 min read",
      category: "Guides",
      gradient: "from-orange-500/20 to-yellow-500/20",
      accent: "text-orange-500 dark:text-yellow-400"
    },
    {
      title: "Case Study: How Acme Corp Scaled Blog Production by 400%",
      excerpt: "An inside look into an enterprise marketing team that adopted our AI SaaS platform, slashing content costs and drastically increasing organic traffic within months.",
      date: "March 02, 2026",
      readTime: "10 min read",
      category: "Case Studies",
      gradient: "from-indigo-500/20 to-blue-500/20",
      accent: "text-indigo-500 dark:text-indigo-400"
    },
    {
      title: "The Ethics of Generative AI in Journalism",
      excerpt: "Navigating the gray areas of AI reporting. Where does assistance end and plagiarism begin? Our stance on ethical content creation and digital watermarking.",
      date: "February 28, 2026",
      readTime: "9 min read",
      category: "Opinion",
      gradient: "from-red-500/20 to-rose-500/20",
      accent: "text-red-500 dark:text-rose-400"
    }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-[#0B0F19] transition-colors duration-500 flex flex-col relative overflow-hidden">
      <div className="fixed top-0 inset-x-0 h-[600px] bg-gradient-to-b from-gray-50/80 to-transparent dark:from-white/[0.02] pointer-events-none -z-10" />

      <PublicNavbar />

      <main className="flex-1 w-full z-10 pt-32 pb-24">
        {/* Header Section */}
        <section className="container-max max-w-7xl mx-auto px-6 mb-16 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-7xl font-extrabold text-gray-900 dark:text-white mb-6 tracking-tight"
          >
            Insights & <span className="text-gradient">Resources</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-xl text-gray-600 dark:text-white/60 max-w-2xl mx-auto"
          >
            Delve into the latest strategies, trends, and expert advice on utilizing artificial intelligence to scale your content operations.
          </motion.p>
        </section>

        {/* Featured Post */}
        <section className="container-max max-w-7xl mx-auto px-6 mb-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="group relative cursor-pointer"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-accent-purple/5 to-accent-blue/5 dark:from-accent-purple/10 dark:to-accent-blue/10 rounded-[3rem] blur-xl transition-all duration-500 group-hover:blur-2xl opacity-50 dark:opacity-100" />

            <div className="relative bg-white dark:bg-[#12141D] rounded-[2.5rem] border border-gray-200 dark:border-white/5 p-4 lg:p-6 shadow-xl flex flex-col lg:flex-row gap-8 items-center overflow-hidden">

              <div className="w-full lg:w-1/2 md:aspect-video rounded-[2rem] overflow-hidden relative shadow-inner">
                <div className="absolute inset-0 bg-accent-purple/10 mix-blend-overlay z-10" />
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000 ease-out"
                />
                <div className="absolute top-6 left-6 z-20 px-4 py-1.5 rounded-full bg-white/90 dark:bg-black/50 backdrop-blur-md text-sm font-bold text-gray-900 dark:text-white border border-white/20">
                  Featured
                </div>
              </div>

              <div className="w-full lg:w-1/2 p-4 lg:p-8 flex flex-col justify-center">
                <div className="flex items-center gap-4 text-sm font-semibold text-gray-500 dark:text-white/40 mb-4">
                  <span className="text-accent-purple bg-accent-purple/10 px-3 py-1 rounded-full">{featuredPost.category}</span>
                  <span>{featuredPost.date}</span>
                  <span className="flex items-center gap-1"><RiTimeLine /> {featuredPost.readTime}</span>
                </div>

                <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-6 leading-tight group-hover:text-accent-purple transition-colors">
                  {featuredPost.title}
                </h2>

                <p className="text-lg text-gray-600 dark:text-white/60 mb-8 leading-relaxed">
                  {featuredPost.excerpt}
                </p>

                <div className="flex items-center text-accent-purple font-bold group-hover:translate-x-2 transition-transform duration-300">
                  Read Article <RiArrowRightLine className="ml-2" />
                </div>
              </div>

            </div>
          </motion.div>
        </section>

        {/* Latest Posts Grid */}
        <section className="container-max max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-10">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Latest Articles</h2>
            <button className="text-gray-500 dark:text-white/50 hover:text-gray-900 dark:hover:text-white font-semibold transition-colors">View All</button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group cursor-pointer bg-white dark:bg-transparent rounded-[2rem] border border-gray-200 dark:border-white/5 p-4 transition-all hover:bg-gray-50 dark:hover:bg-white/5 shadow-sm hover:shadow-xl dark:shadow-none"
              >
                {/* Abstract Thumbnail Placeholder */}
                <div className={`w-full aspect-video rounded-[1.5rem] bg-gradient-to-tr ${post.gradient} mb-6 relative overflow-hidden border border-gray-100 dark:border-white/5`}>
                  <div className="absolute inset-0 bg-white/40 dark:bg-black/20 backdrop-blur-sm group-hover:backdrop-blur-none transition-all duration-700" />
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 mix-blend-overlay bg-black/10" />
                </div>

                <div className="px-2 pb-4">
                  <div className="flex items-center gap-3 text-xs font-semibold text-gray-500 dark:text-white/40 mb-4">
                    <span className={post.accent}>{post.category}</span>
                    <span>•</span>
                    <span>{post.date}</span>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 leading-snug group-hover:text-accent-blue transition-colors">
                    {post.title}
                  </h3>

                  <p className="text-gray-600 dark:text-white/50 text-sm leading-relaxed mb-6 line-clamp-3">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center text-sm font-bold text-gray-900 dark:text-white group-hover:translate-x-1 transition-transform">
                    Read Article <RiArrowRightLine className="ml-2 text-accent-blue" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <button className="px-8 py-4 bg-gray-100 dark:bg-white/5 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-white/10 rounded-xl font-bold transition-all shadow-sm">
              Load More Articles
            </button>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
};

export default Blog;
