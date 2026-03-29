import { motion } from 'framer-motion';
import { RiRocketLine, RiBugLine, RiToolsLine, RiArrowRightLine } from 'react-icons/ri';
import PublicNavbar from '../../components/layout/PublicNavbar';
import PublicFooter from '../../components/layout/PublicFooter';

const Changelog = () => {
  const updates = [
    {
      version: 'v2.1.0',
      date: 'March 28, 2026',
      type: 'Feature',
      icon: RiRocketLine,
      color: 'text-accent-purple bg-accent-purple/10 border-accent-purple/20',
      title: 'Advanced AI Generative Models',
      description: 'We have completely overhauled our generation pipeline. You can now choose specialized models for specific copytypes—from highly creative narrative writing to strict factual reporting. Additionally, the context window has been expanded to 128k tokens for long-form analysis.',
      bulletins: ['Added 3 new specialized AI models', 'Expanded maximum context to 128k tokens', 'New "Brand Voice" fine-tuning dashboard']
    },
    {
      version: 'v2.0.5',
      date: 'March 15, 2026',
      type: 'Improvement',
      icon: RiToolsLine,
      color: 'text-blue-500 bg-blue-500/10 border-blue-500/20',
      title: 'Faster API Response Times & UX Tweaks',
      description: 'Optimized our edge functions resulting in a 40% decrease in latency for text generation requests globally. The dashboard UI has also been polished for a smoother scrolling experience.',
      bulletins: ['40% reduction in average TTFB', 'Smoother transition animations', 'Improved mobile responsiveness on sidebar']
    },
    {
      version: 'v2.0.0',
      date: 'February 01, 2026',
      type: 'Major Release',
      icon: RiRocketLine,
      color: 'text-green-500 bg-green-500/10 border-green-500/20',
      title: 'The Next Generation Platform',
      description: 'Introducing our entirely new standalone application. Redesigned from the ground up, v2.0 brings an intuitive dashboard, real-time multi-user collaboration tools, and the highly anticipated project folders feature.',
      bulletins: ['Complete UI/UX redesign', 'Real-time collaborative editing', 'Project folder organization structure']
    },
    {
      version: 'v1.9.4',
      date: 'January 12, 2026',
      type: 'Fix',
      icon: RiBugLine,
      color: 'text-orange-500 bg-orange-500/10 border-orange-500/20',
      title: 'Billing Sync & Minor Bugs Resolved',
      description: 'Fixed an edge case where invoice synchronization with Stripe was occasionally delayed for annual plan upgrades. Resolved a visual glitch in the dark mode dropdown menus.',
      bulletins: ['Fixed Stripe webhook race condition', 'Corrected dark mode dropdown z-index', 'Resolved text overflow in history table']
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0B0F19] transition-colors duration-500 flex flex-col relative overflow-hidden">
      <div className="fixed top-0 inset-x-0 h-[500px] bg-gradient-to-b from-accent-purple/5 to-transparent dark:from-accent-purple/10 pointer-events-none -z-10" />

      <PublicNavbar />

      <main className="flex-1 w-full z-10 pt-32 pb-24">
        {/* Header Section */}
        <section className="container-max max-w-5xl mx-auto px-6 mb-20 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative w-full h-[300px] md:h-[400px] rounded-[3rem] overflow-hidden mb-12 border border-gray-200 dark:border-white/10 shadow-xl group"
          >
            <div className="absolute inset-0 bg-accent-blue/10 dark:bg-black/20 mix-blend-overlay z-10 pointer-events-none" />
            <img
              src="/changelog-hero.png"
              alt="Software Updates Illustration"
              className="w-full h-full object-cover relative z-0 group-hover:scale-105 transition-transform duration-1000 ease-out"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-gray-50 dark:from-[#0B0F19] to-transparent z-10 pointer-events-none" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-5xl md:text-7xl font-extrabold text-gray-900 dark:text-white mb-6 tracking-tight"
          >
            Product <span className="text-gradient">Changelog</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-xl text-gray-600 dark:text-white/60 max-w-2xl mx-auto"
          >
            Keep track of our latest feature releases, improvements, and bug fixes as we continuously evolve the platform.
          </motion.p>
        </section>

        {/* Timeline Section */}
        <section className="container-max max-w-4xl mx-auto px-6">
          <div className="relative border-l-2 border-gray-200 dark:border-white/10 ml-4 md:ml-8 lg:ml-12 pl-8 md:pl-12 space-y-20">
            {updates.map((update, i) => (
              <motion.div
                key={update.version}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="relative"
              >
                {/* Timeline Dot */}
                <div className={`absolute -left-[43px] md:-left-[59px] w-6 h-6 md:w-8 md:h-8 rounded-full border-4 border-gray-50 dark:border-[#0B0F19] ${update.color.split(' ')[1].replace('/10', '')} ${update.color.split(' ')[0]} flex items-center justify-center shadow-lg bg-white dark:bg-[#12141D]`}>
                  <div className="w-2 h-2 rounded-full bg-current" />
                </div>

                {/* Date & Badge Header */}
                <div className="flex flex-wrap items-center gap-4 mb-4">
                  <span className="text-sm font-bold text-gray-500 dark:text-white/40 uppercase tracking-widest">{update.date}</span>
                  <div className={`px-3 py-1 rounded-full text-xs font-bold border flex items-center gap-1.5 ${update.color}`}>
                    <update.icon className="text-sm" /> {update.type}
                  </div>
                  <div className="px-3 py-1 rounded-full text-xs font-bold bg-gray-100 dark:bg-white/5 text-gray-700 dark:text-white/70 border border-gray-200 dark:border-white/10">
                    {update.version}
                  </div>
                </div>

                {/* Content Box */}
                <div className="bg-white dark:bg-[#12141D] rounded-3xl p-8 lg:p-10 border border-gray-200 dark:border-white/5 shadow-sm hover:shadow-xl dark:shadow-none transition-shadow group">
                  <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-4 group-hover:text-accent-blue transition-colors">
                    {update.title}
                  </h2>
                  <p className="text-lg text-gray-600 dark:text-white/60 leading-relaxed mb-6">
                    {update.description}
                  </p>

                  <ul className="space-y-3">
                    {update.bulletins.map((bullet, idx) => (
                      <li key={idx} className="flex items-start text-gray-600 dark:text-white/70">
                        <span className="mr-3 mt-1.5 w-1.5 h-1.5 rounded-full bg-accent-purple/50 flex-shrink-0" />
                        <span className="leading-relaxed">{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {update.type === 'Feature' && (
                    <div className="mt-8 pt-6 border-t border-gray-100 dark:border-white/5">
                      <button className="text-accent-purple font-bold hover:text-accent-blue transition-colors flex items-center gap-2">
                        Read full release notes <RiArrowRightLine />
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-24">
            <p className="text-gray-500 dark:text-white/40 mb-6 font-medium">Looking for older updates?</p>
            <button className="px-6 py-3 border border-gray-200 dark:border-whiite/10 rounded-xl bg-white dark:bg-transparent text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-white/5 transition-colors font-semibold">
              Load Previous Versions
            </button>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
};

export default Changelog;
