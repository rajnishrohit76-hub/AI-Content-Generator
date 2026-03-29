import { motion } from 'framer-motion';
import { RiTeamLine, RiGlobalLine, RiAwardLine, RiRocketLine, RiLineChartLine, RiUserSmileLine } from 'react-icons/ri';
import PublicNavbar from '../../components/layout/PublicNavbar';
import PublicFooter from '../../components/layout/PublicFooter';
import Card from '../../components/ui/Card';
import { FallingPattern } from '../../components/ui/falling-pattern';

const About = () => {
  const stats = [
    { label: 'Active Users', value: '50k+', icon: RiUserSmileLine },
    { label: 'Content Generated', value: '10M+', icon: RiLineChartLine },
    { label: 'Global Reach', value: '120+', icon: RiGlobalLine },
    { label: 'Team Members', value: '25+', icon: RiTeamLine }
  ];

  const values = [
    { title: "Innovation First", description: "Constantly pushing the boundaries of AI to deliver the best content generation experience.", icon: RiRocketLine },
    { title: "User-Centric Design", description: "Building intuitive interfaces that empower creators rather than confusing them.", icon: RiTeamLine },
    { title: "Absolute Quality", description: "We hold ourselves to the highest standard of generative text, ensuring plagiarism-free content.", icon: RiAwardLine },
    { title: "Global Accessibility", description: "Making high-quality writing accessible to everyone, everywhere, in any language.", icon: RiGlobalLine }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-[#0B0F19] transition-colors duration-500 flex flex-col overflow-hidden relative">
      <div className="fixed top-20 -left-20 w-[30rem] h-[30rem] bg-accent-purple/10 rounded-full blur-[120px] pointer-events-none -z-10 transform-gpu" />
      <div className="fixed bottom-20 -right-20 w-[40rem] h-[40rem] bg-accent-blue/10 rounded-full blur-[150px] pointer-events-none -z-10 transform-gpu" />

      <PublicNavbar />

      <main className="flex-1 w-full z-10 pt-32 pb-20">
        {/* Hero Section */}
        <section className="relative pt-20 pb-16 px-6 text-center">
          <div className="container-max relative z-10">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-5xl md:text-7xl font-extrabold text-gray-900 dark:text-white mb-6 tracking-tight"
            >
              Our Mission is to <br className="hidden md:block" /> <span className="text-gradient">Empower Creators</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-xl text-gray-600 dark:text-white/60 max-w-3xl mx-auto leading-relaxed mb-16"
            >
              We believe that everyone has a story to tell, a product to sell, or a brand to build. Our AI content generator serves as the ultimate writing partner to help you achieve your goals faster.
            </motion.p>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 px-6 bg-gray-50/50 dark:bg-white/[0.02] border-y border-gray-200 dark:border-white/5 relative overflow-hidden">
          <div className="absolute inset-0 z-0 opacity-20 dark:opacity-40 pointer-events-none">
            <FallingPattern className="h-full [mask-image:radial-gradient(ellipse_100%_100%_at_50%_50%,black_40%,transparent_100%)]" />
          </div>
          <div className="container-max relative z-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="text-center"
                >
                  <div className="w-12 h-12 mx-auto bg-white dark:bg-[#12141D] rounded-xl flex items-center justify-center text-accent-purple text-2xl shadow-sm border border-gray-100 dark:border-white/10 mb-4">
                    <stat.icon />
                  </div>
                  <h3 className="text-4xl lg:text-5xl font-black text-gray-900 dark:text-white mb-2 tracking-tight">{stat.value}</h3>
                  <p className="text-gray-500 dark:text-white/50 font-medium uppercase tracking-wider text-xs">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-24 px-6 container-max max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">The Story Behind the AI</h2>
              <p className="text-gray-600 dark:text-white/60 leading-relaxed mb-4">
                Founded in 2026, our platform was born out of a stark realization: while the internet provides infinite distribution, content creation remains the biggest bottleneck for businesses and individuals alike.
              </p>
              <p className="text-gray-600 dark:text-white/60 leading-relaxed">
                We set out to build a tool that didn't just replace human writing, but augmented it. A platform designed to break through writer's block, optimize for SEO organically, and structure coherent thoughts at scale.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="aspect-square rounded-3xl bg-gradient-to-tr from-accent-purple/20 to-accent-blue/20 border border-white/10 flex items-center justify-center overflow-hidden relative shadow-2xl group">
                <div className="absolute inset-0 bg-accent-purple/10 dark:bg-black/20 mix-blend-overlay z-10 pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent z-10 pointer-events-none" />
                <img
                  src="/ai-story-illustration.png"
                  alt="AI Content Generation Illustration"
                  className="w-full h-full object-cover relative z-0 group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Core Values */}
        <section className="py-24 px-6 bg-gray-50 dark:bg-[#12141D] border-y border-gray-200 dark:border-white/5 relative">
          <div className="container-max">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">Our Core Values</h2>
              <p className="text-gray-600 dark:text-white/60 max-w-2xl mx-auto">The principles that guide our everyday decisions and engineering.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((v, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <Card className="bg-white dark:bg-[#0B0F19] border-gray-200 dark:border-white/5 h-full hover:border-accent-purple/30 transition-colors group shadow-sm hover:shadow-xl dark:shadow-none hover:shadow-accent-purple/5">
                    <div className="w-12 h-12 rounded-lg bg-gray-50 dark:bg-white/5 flex items-center justify-center text-accent-purple mb-6 group-hover:scale-110 transition-transform shadow-sm dark:shadow-none">
                      <v.icon className="text-xl" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 tracking-tight">{v.title}</h3>
                    <p className="text-sm text-gray-600 dark:text-white/50 leading-relaxed">{v.description}</p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

      </main>
      <PublicFooter />
    </div>
  );
};

export default About;
