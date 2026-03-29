import { motion } from 'framer-motion';
import { RiSearchLine, RiArrowRightLine, RiShieldCheckLine } from 'react-icons/ri';
import PublicNavbar from '../../components/layout/PublicNavbar';
import PublicFooter from '../../components/layout/PublicFooter';
import { FallingPattern } from '../../components/ui/falling-pattern';

const Integrations = () => {
  const categories = ['All', 'Communication', 'CMS', 'E-commerce', 'Automation', 'CRM'];

  const integrations = [
    {
      name: 'Slack',
      category: 'Communication',
      description: 'Get notifications and generate content directly in your channels.',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/slack/slack-original.svg',
      color: 'bg-[#4A154B]/10 dark:bg-[#4A154B]/20 text-[#4A154B] dark:text-[#E01E5A]'
    },
    {
      name: 'WordPress',
      category: 'CMS',
      description: 'Automatically publish AI-generated articles directly to your blog.',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-plain.svg',
      color: 'bg-[#21759B]/10 dark:bg-[#21759B]/20 text-[#21759B] dark:text-[#38bdf8]'
    },
    {
      name: 'Shopify',
      category: 'E-commerce',
      description: 'Generate product descriptions and synchronize them with your store.',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/shopify/shopify-original.svg',
      color: 'bg-[#95BF47]/10 dark:bg-[#95BF47]/20 text-[#95BF47] dark:text-[#95BF47]'
    },
    {
      name: 'Notion',
      category: 'Productivity',
      description: 'Sync documentation and notes to create AI context seamlessly.',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/notion/notion-original.svg',
      color: 'bg-gray-200 dark:bg-white/10 text-gray-900 dark:text-white'
    },
    {
      name: 'Zapier',
      category: 'Automation',
      description: 'Connect with over 5000+ apps to automate your content workflows.',
      icon: 'https://cdn.worldvectorlogo.com/logos/zapier-1.svg',
      color: 'bg-[#FF4F00]/10 dark:bg-[#FF4F00]/20 text-[#FF4F00] dark:text-[#FF4F00]'
    },
    {
      name: 'Figma',
      category: 'Design',
      description: 'Bring AI-generated copy directly into your Figma designs instantly.',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg',
      color: 'bg-[#F24E1E]/10 dark:bg-[#F24E1E]/20 text-[#F24E1E] dark:text-[#F24E1E]'
    },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-[#0B0F19] transition-colors duration-500 flex flex-col overflow-hidden relative">
      <div className="fixed top-20 -left-20 w-[40rem] h-[40rem] bg-accent-purple/10 rounded-full blur-[150px] pointer-events-none -z-10" />
      <div className="fixed bottom-20 -right-20 w-[50rem] h-[50rem] bg-accent-blue/10 rounded-full blur-[150px] pointer-events-none -z-10" />

      <PublicNavbar />

      <main className="flex-1 w-full z-10 pt-32 pb-20">
        {/* Hero Section */}
        <section className="relative pt-12 pb-20 px-6 container-max max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 dark:text-white mb-6 tracking-tight leading-tight">
                Connect your <br className="hidden md:block" /><span className="text-gradient">favorite tools</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-white/60 leading-relaxed mb-8 max-w-xl">
                Seamlessly integrate our AI Content Generator with your existing workflow. Push high-quality content out to CMS, CRM, and communication channels with a single click.
              </p>

              <div className="relative max-w-md">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <RiSearchLine className="text-gray-400 dark:text-white/40 text-xl" />
                </div>
                <input
                  type="text"
                  placeholder="Search integrations (e.g., Slack)..."
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 dark:bg-[#12141D] border border-gray-200 dark:border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-accent-purple focus:border-transparent text-gray-900 dark:text-white transition-all shadow-sm"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative lg:h-[600px] flex items-center justify-center"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-accent-purple/20 to-accent-blue/20 rounded-[3rem] blur-3xl opacity-50 dark:opacity-30" />
              <div className="relative w-full aspect-square md:aspect-auto md:h-[500px] rounded-[2.5rem] overflow-hidden border border-white/20 dark:border-white/10 shadow-2xl group">
                <div className="absolute inset-0 bg-accent-purple/10 dark:bg-black/20 mix-blend-overlay z-10 pointer-events-none" />
                <img
                  src="/integration-hero.png"
                  alt="App Integration Ecosystem Illustration"
                  className="w-full h-full object-cover relative z-0 group-hover:scale-105 transition-transform duration-1000 ease-out"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent z-10 pointer-events-none" />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Directory Section */}
        <section className="py-16 px-6 bg-gray-50/50 dark:bg-[#0B0F19] border-t border-gray-200/50 dark:border-white/5 relative">
          <div className="absolute inset-0 z-0 opacity-20 dark:opacity-40 pointer-events-none">
            <FallingPattern className="h-full [mask-image:radial-gradient(ellipse_100%_100%_at_50%_0%,black_40%,transparent_100%)]" />
          </div>

          <div className="container-max max-w-7xl mx-auto relative z-10">
            {/* Category Filter */}
            <div className="flex flex-wrap items-center gap-3 mb-12">
              {categories.map((cat, i) => (
                <button
                  key={cat}
                  className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${i === 0 ? 'bg-gray-900 text-white dark:bg-white dark:text-gray-900 shadow-lg' : 'bg-white dark:bg-white/5 text-gray-600 dark:text-white/60 border border-gray-200 dark:border-white/10 hover:border-gray-300 dark:hover:border-white/20 hover:text-gray-900 dark:hover:text-white shadow-sm'}`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Integration Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {integrations.map((app, i) => (
                <motion.div
                  key={app.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="bg-white dark:bg-[#12141D] border border-gray-200 dark:border-white/5 hover:border-accent-purple/30 dark:hover:border-accent-purple/40 rounded-3xl p-8 transition-all duration-300 shadow-sm hover:shadow-xl dark:shadow-none hover:shadow-accent-purple/5 group cursor-pointer"
                >
                  <div className="flex justify-between items-start mb-6">
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center p-3 ${app.color}`}>
                      <img src={app.icon} alt={app.name} className="w-full h-full object-contain filter drop-shadow-sm" />
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-white/50">
                      {app.category}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-accent-purple transition-colors">{app.name}</h3>
                  <p className="text-gray-600 dark:text-white/60 leading-relaxed mb-6 h-14">
                    {app.description}
                  </p>
                  <div className="pt-6 border-t border-gray-100 dark:border-white/5 flex items-center text-accent-purple font-semibold group-hover:translate-x-1 transition-transform">
                    Connect Integration <RiArrowRightLine className="ml-2" />
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="text-center mt-16">
              <button className="px-8 py-4 bg-gray-100 dark:bg-white/5 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-white/10 rounded-xl font-bold transition-all inline-flex items-center gap-2">
                View All Integrations <RiArrowRightLine />
              </button>
            </div>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
};

export default Integrations;
