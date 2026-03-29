import { motion } from 'framer-motion';
import { 
  RiMagicLine, RiRocketLine, RiSearchEyeLine, RiCodeSSlashLine, 
  RiTranslate2, RiTeamLine, RiCheckDoubleLine, RiFlashlightFill 
} from 'react-icons/ri';
import PublicNavbar from '../../components/layout/PublicNavbar';
import PublicFooter from '../../components/layout/PublicFooter';
import Card from '../../components/ui/Card';
import { FallingPattern } from '../../components/ui/falling-pattern';

const Features = () => {
  const features = [
    {
      icon: RiMagicLine,
      title: "Context-Aware Generation",
      description: "Our AI doesn't just write words; it understands your brand's unique voice and the specific context of your prompt to generate highly relevant content.",
      highlight: "Over 50+ templates trained on millions of high-performing articles."
    },
    {
      icon: RiSearchEyeLine,
      title: "Built-in SEO Optimization",
      description: "Stop guessing what keywords to use. Generate content that is inherently structured to rank on Google with automatic LSI keyword inclusion.",
      highlight: "Includes meta descriptions, optimized H1/H2 tags, and ideal keyword density."
    },
    {
      icon: RiCodeSSlashLine,
      title: "Developer-Ready Formats",
      description: "Export directly to Markdown, HTML, or JSON. Perfect for headless CMS platforms, Next.js blogs, and automated publication pipelines.",
      highlight: "One-click copy or direct API integration available."
    },
    {
      icon: RiTranslate2,
      title: "Multilingual Capabilities",
      description: "Break into global markets effortlessly. Translate or generate native-sounding content in over 30+ languages without losing the original meaning.",
      highlight: "Supports Spanish, French, German, Mandarin, Hindi, and more."
    },
    {
      icon: RiTeamLine,
      title: "Team Collaboration",
      description: "Work seamlessly with your marketing team. Share generated drafts, leave comments, and maintain a centralized history of all content created.",
      highlight: "Role-based access control for Editors, Writers, and Admins."
    },
    {
      icon: RiRocketLine,
      title: "Hyper-Fast infrastructure",
      description: "Built on edge networks to ensure that no matter where you are in the world, your content generation requests are fulfilled in under 3 seconds.",
      highlight: "99.99% uptime SLA on our Enterprise plans."
    }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-[#0B0F19] transition-colors duration-500 flex flex-col overflow-hidden relative">
      {/* Background Orbs */}
      <div className="fixed top-20 -left-20 w-[30rem] h-[30rem] bg-accent-purple/10 rounded-full blur-[120px] pointer-events-none -z-10 transform-gpu" />
      <div className="fixed bottom-20 -right-20 w-[40rem] h-[40rem] bg-accent-blue/10 rounded-full blur-[150px] pointer-events-none -z-10 transform-gpu" />

      <PublicNavbar />
      
      <main className="flex-1 w-full z-10">
        {/* Features Hero */}
        <section className="relative pt-40 pb-20 px-6 border-b border-gray-200 dark:border-white/5 overflow-hidden">
          <div className="absolute inset-0 z-0 opacity-40 dark:opacity-80">
             <FallingPattern className="h-full [mask-image:radial-gradient(ellipse_100%_100%_at_50%_50%,black_40%,transparent_100%)]" />
          </div>
          <div className="container-max text-center relative z-10">
            <motion.h1 
               initial={{ opacity: 0, y: 30 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.6, delay: 0.1 }}
               className="text-5xl md:text-7xl font-extrabold text-gray-900 dark:text-white mb-6 tracking-tight"
            >
              Engineered for <span className="text-gradient">Excellence</span>
            </motion.h1>
            <motion.p 
               initial={{ opacity: 0, y: 30 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.6, delay: 0.2 }}
               className="text-xl text-gray-600 dark:text-white/60 max-w-3xl mx-auto leading-relaxed"
            >
              Everything you need to scale your content strategy. From ultra-fast generation to deep SEO optimization, our platform provides the tools to dominate your niche.
            </motion.p>
          </div>
        </section>

        {/* Feature Grid */}
        <section className="py-24 px-6 container-max">
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
             {features.map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="h-full"
                >
                  <Card className="h-full bg-white dark:bg-[#12141D] border-gray-200 dark:border-white/5 hover:border-accent-purple/40 hover:shadow-2xl hover:shadow-accent-purple/10 transition-all duration-500 group relative overflow-hidden flex flex-col">
                    <div className="absolute top-0 right-0 p-8 opacity-5 dark:opacity-10 group-hover:opacity-10 dark:group-hover:opacity-20 transition-opacity duration-500 pointer-events-none transform group-hover:scale-110 group-hover:-rotate-12">
                      <feature.icon className="text-8xl text-accent-purple" />
                    </div>
                    
                    <div className="w-14 h-14 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 flex items-center justify-center text-accent-purple text-2xl mb-8 group-hover:scale-110 transition-transform duration-300 relative z-10 shadow-sm dark:shadow-none">
                      <feature.icon />
                    </div>
                    
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 relative z-10 tracking-tight">{feature.title}</h3>
                    <p className="text-gray-600 dark:text-white/60 leading-relaxed mb-8 flex-1 relative z-10">{feature.description}</p>
                    
                    <div className="mt-auto pt-6 border-t border-gray-100 dark:border-white/5 relative z-10">
                       <p className="flex items-start gap-2 text-sm text-gray-700 dark:text-white/80 font-medium">
                         <RiCheckDoubleLine className="text-green-500 text-lg shrink-0 mt-0.5" />
                         {feature.highlight}
                       </p>
                    </div>
                  </Card>
                </motion.div>
             ))}
           </div>
        </section>

        {/* Deep Dive Section (Zig Zag) */}
        <section className="py-24 px-6 bg-gray-50 dark:bg-white/[0.02] border-y border-gray-200 dark:border-white/5">
          <div className="container-max space-y-32">
            {/* Row 1 */}
            <div className="flex flex-col lg:flex-row items-center gap-16">
               <motion.div 
                 initial={{ opacity: 0, x: -50 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.8 }}
                 className="flex-1 space-y-6"
               >
                 <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 dark:text-white leading-tight tracking-tight">Bypass Writers Block Forever.</h2>
                 <p className="text-lg text-gray-600 dark:text-white/60 leading-relaxed">
                   Staring at a blank page is a thing of the past. Provide a simple prompt, set your tone, and watch as our advanced AI constructs highly engaging, contextually accurate content in real-time. 
                 </p>
                 <ul className="space-y-3 pt-4">
                   {['Blog posts and articles', 'Social media captions & threads', 'A/B testing ad copy', 'Cold email outreach'].map((item, i) => (
                     <li key={i} className="flex items-center gap-3 text-gray-700 dark:text-white/80 font-medium">
                       <span className="w-6 h-6 rounded-full bg-accent-purple/20 flex items-center justify-center text-accent-purple text-xs"><RiCheckDoubleLine /></span> {item}
                     </li>
                   ))}
                 </ul>
               </motion.div>

               <motion.div 
                 initial={{ opacity: 0, x: 50 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.8 }}
                 className="flex-1 w-full"
               >
                 {/* Abstract UI Mockup */}
                 <div className="bg-white dark:bg-[#12141D] rounded-2xl border border-gray-200 dark:border-white/10 shadow-2xl overflow-hidden relative group">
                   <div className="absolute inset-0 bg-gradient-to-tr from-accent-purple/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                   <div className="h-10 border-b border-gray-100 dark:border-white/5 flex items-center px-4 gap-2 bg-gray-50 dark:bg-white/[0.02]">
                     <div className="w-3 h-3 rounded-full bg-red-400" />
                     <div className="w-3 h-3 rounded-full bg-yellow-400" />
                     <div className="w-3 h-3 rounded-full bg-green-400" />
                   </div>
                   <div className="p-8 space-y-6">
                     <div className="space-y-3">
                        <div className="h-4 w-24 bg-accent-purple/20 rounded-md" />
                        <div className="h-8 w-3/4 bg-gray-100 dark:bg-white/5 rounded-md" />
                     </div>
                     <div className="space-y-4 pt-4 border-t border-gray-100 dark:border-white/5">
                       <div className="h-4 w-full bg-gray-50 dark:bg-white/5 rounded-md animate-pulse delay-75" />
                       <div className="h-4 w-full bg-gray-50 dark:bg-white/5 rounded-md animate-pulse delay-100" />
                       <div className="h-4 w-11/12 bg-gray-50 dark:bg-white/5 rounded-md animate-pulse delay-150" />
                       <div className="h-4 w-4/5 bg-gray-50 dark:bg-white/5 rounded-md animate-pulse delay-200" />
                     </div>
                     <div className="pt-6 flex gap-4">
                       <div className="h-10 w-32 bg-accent-purple/80 rounded-lg shadow-lg shadow-purple-500/20" />
                       <div className="h-10 w-24 border border-gray-200 dark:border-white/10 rounded-lg" />
                     </div>
                   </div>
                 </div>
               </motion.div>
            </div>

            {/* Row 2 */}
            <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
               <motion.div 
                 initial={{ opacity: 0, x: 50 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.8 }}
                 className="flex-1 space-y-6"
               >
                 <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 dark:text-white leading-tight tracking-tight">Rank Higher, Faster.</h2>
                 <p className="text-lg text-gray-600 dark:text-white/60 leading-relaxed">
                   Generating text is easy. Generating text that Google loves is hard. Our platform integrates real-time SEO data to ensure your content is perfectly optimized before you even hit publish.
                 </p>
               </motion.div>

               <motion.div 
                 initial={{ opacity: 0, x: -50 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.8 }}
                 className="flex-1 w-full"
               >
                 {/* Abstract UI Mockup */}
                 <div className="bg-white dark:bg-[#12141D] rounded-2xl border border-gray-200 dark:border-white/10 shadow-2xl p-8 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-48 h-48 bg-accent-blue/5 blur-[50px] rounded-full group-hover:bg-accent-blue/10 transition-colors duration-500" />
                    <div className="flex items-center justify-between mb-8 border-b border-gray-100 dark:border-white/5 pb-6">
                      <span className="font-bold text-gray-900 dark:text-white text-lg">SEO Score</span>
                      <div className="flex items-center gap-3">
                        <span className="text-4xl font-black text-green-500 drop-shadow-[0_0_15px_rgba(34,197,94,0.3)]">98</span>
                        <span className="text-gray-400 dark:text-white/40 font-medium">/ 100</span>
                      </div>
                    </div>
                    <div className="space-y-6 relative z-10">
                       {[
                         { label: 'Readability Index', val: 92 },
                         { label: 'Keyword Density', val: 88 },
                         { label: 'Meta Tag Optimization', val: 100 },
                         { label: 'Plagiarism Check', val: 100 }
                       ].map((item, i) => (
                         <div key={i} className="flex flex-col gap-2">
                           <div className="flex justify-between">
                             <span className="text-sm font-medium text-gray-700 dark:text-white/80">{item.label}</span>
                             <span className="text-sm font-bold text-gray-900 dark:text-white">{item.val}%</span>
                           </div>
                           <div className="w-full h-2.5 bg-gray-100 dark:bg-white/5 rounded-full overflow-hidden border border-gray-200 dark:border-white/5">
                              <motion.div 
                                initial={{ width: 0 }}
                                whileInView={{ width: `${item.val}%` }}
                                transition={{ duration: 1, delay: i * 0.2 }}
                                className={`h-full rounded-full ${item.val === 100 ? 'bg-green-500' : 'bg-accent-blue'}`} 
                              />
                           </div>
                         </div>
                       ))}
                    </div>
                 </div>
               </motion.div>
            </div>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
};

export default Features;
