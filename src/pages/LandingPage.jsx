import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  RiMagicLine, RiRocketLine, RiShieldFlashLine, RiSpeedLine, RiBarChartLine, 
  RiSunLine, RiMoonLine, RiCheckLine, RiStarFill, RiArrowRightLine, 
  RiPlayCircleLine, RiCodeBoxLine, RiImageLine, RiPenNibLine, RiLayoutMasonryLine,
  RiOpenaiFill, RiGoogleFill, RiAmazonFill, RiPaypalFill, RiNetflixFill,
  RiAddCircleLine, RiSubtractLine
} from 'react-icons/ri';
import { useState } from 'react';
import { FallingPattern } from '../components/ui/falling-pattern';
import { useTheme } from '../context/ThemeContext';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import PublicNavbar from '../components/layout/PublicNavbar';
import PublicFooter from '../components/layout/PublicFooter';

const LandingPage = () => {
  const { theme, toggleTheme } = useTheme();
  const [openFaq, setOpenFaq] = useState(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background blobs */}
      <div className="fixed top-0 -left-10 w-[40rem] h-[40rem] bg-accent-purple/20 rounded-full blur-[120px] -z-10 animate-pulse-slow pointer-events-none transform-gpu" />
      <div className="fixed top-1/2 -right-10 w-[40rem] h-[40rem] bg-accent-blue/10 rounded-full blur-[150px] -z-10 pointer-events-none transform-gpu" />

      <PublicNavbar />

      {/* Hero Section */}
      <section className="relative w-full overflow-hidden section-padding pt-32 pb-20 flex flex-col items-center text-center min-h-screen justify-center border-b border-gray-200 dark:border-white/5">
        <div className="absolute inset-0 z-0">
          <FallingPattern className="h-full [mask-image:radial-gradient(ellipse_100%_100%_at_50%_50%,black_40%,transparent_100%)] opacity-80" />
        </div>
        <div className="relative z-10 w-full flex flex-col items-center">
        <motion.h1
          className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight leading-tight text-gray-900 dark:text-white"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Generate <span className="text-gradient">AI Content</span> <br />
          in Seconds
        </motion.h1>

        <motion.p
          className="text-gray-600 dark:text-white/60 text-lg md:text-xl max-w-2xl mb-10 leading-relaxed font-medium"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          The ultimate platform for creators, marketers, and developers.
          Create high-quality, SEO-optimized content with the power of advanced AI.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <Link to="/register">
            <Button size="lg" className="w-full sm:w-auto shadow-lg shadow-purple-500/20">Start Generating Free</Button>
          </Link>
          <Button variant="secondary" size="lg" className="w-full sm:w-auto backdrop-blur-md bg-white/10 dark:bg-white/5 border border-gray-200 dark:border-white/10 hover:bg-white/20 dark:hover:bg-white/10 transition-all">View Demo</Button>
        </motion.div>
        </div>
      </section>

      {/* Trusted By (Logo Cloud) */}
      <section className="py-12 border-b border-gray-200 dark:border-white/5 bg-gray-50/50 dark:bg-[#0B0F19]/50 w-full overflow-hidden flex flex-col items-center">
        <p className="text-sm font-semibold text-gray-400 dark:text-white/40 uppercase tracking-widest mb-6">Trusted by innovative teams worldwide</p>
        <div className="flex gap-8 md:gap-16 items-center justify-center flex-wrap opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
          <RiOpenaiFill className="text-4xl hover:text-[#10a37f] transition-colors" />
          <RiGoogleFill className="text-4xl hover:text-[#4285F4] transition-colors" />
          <RiAmazonFill className="text-4xl hover:text-[#FF9900] transition-colors" />
          <RiPaypalFill className="text-4xl hover:text-[#00457C] transition-colors" />
          <RiNetflixFill className="text-4xl hover:text-[#E50914] transition-colors" />
        </div>
      </section>

      {/* Features Section (Bento Grid) */}
      <section className="section-padding container-max pt-24">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-purple/10 text-accent-purple font-semibold text-sm mb-4">
            <RiMagicLine /> Unmatched Capabilities
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">Everything you need to <span className="text-gradient">create</span></h2>
          <p className="text-gray-500 dark:text-white/60 text-lg max-w-2xl mx-auto">One powerful platform engineered to accelerate your workflow and elevate your final product.</p>
        </div>

        <motion.div
           variants={containerVariants}
           initial="hidden"
           whileInView="visible"
           viewport={{ once: true, margin: "-100px" }}
           className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px]"
        >
          {/* Large Card 1 */}
          <motion.div variants={itemVariants} className="md:col-span-2 h-full">
            <Card className="h-full group relative overflow-hidden bg-gradient-to-br from-white to-gray-50 dark:from-[#12141D] dark:to-[#0B0F19] border-gray-200 dark:border-white/5 hover:border-accent-purple/50 transition-all duration-500">
              <div className="absolute top-0 right-0 w-64 h-64 bg-accent-purple/10 rounded-full blur-[80px] group-hover:bg-accent-purple/20 transition-all duration-500" />
              <div className="relative z-10 flex flex-col h-full justify-between p-2">
                <div className="w-14 h-14 rounded-2xl bg-white shadow-md dark:bg-white/5 flex items-center justify-center text-accent-purple text-3xl mb-6">
                  <RiRocketLine />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">Lightning Fast Generation</h3>
                  <p className="text-gray-500 dark:text-white/60 leading-relaxed max-w-md">Our optimized infrastructure ensures you receive high-quality outputs in less than 5 seconds, no matter the complexity.</p>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Small Card 1 */}
          <motion.div variants={itemVariants} className="h-full">
            <Card className="h-full group relative overflow-hidden bg-white dark:bg-[#12141D] border-gray-200 dark:border-white/5 hover:border-accent-blue/50 transition-all duration-500">
              <div className="absolute bottom-0 right-0 w-32 h-32 bg-accent-blue/10 rounded-full blur-[50px] group-hover:bg-accent-blue/20 transition-all duration-500" />
              <div className="relative z-10 flex flex-col h-full justify-between">
                <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-accent-blue/20 flex items-center justify-center text-accent-blue text-2xl mb-4">
                  <RiShieldFlashLine />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">SEO Optimized</h3>
                  <p className="text-gray-500 dark:text-white/60 text-sm">Content inherently structured to rank on search engines.</p>
                </div>
              </div>
            </Card>
          </motion.div>

           {/* Small Card 2 */}
           <motion.div variants={itemVariants} className="h-full">
            <Card className="h-full group relative overflow-hidden bg-white dark:bg-[#12141D] border-gray-200 dark:border-white/5 hover:border-pink-500/50 transition-all duration-500">
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-pink-500/10 rounded-full blur-[50px] group-hover:bg-pink-500/20 transition-all duration-500" />
              <div className="relative z-10 flex flex-col h-full justify-between">
                <div className="w-12 h-12 rounded-xl bg-pink-50 dark:bg-pink-500/20 flex items-center justify-center text-pink-500 text-2xl mb-4">
                  <RiLayoutMasonryLine />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">Multiple Formats</h3>
                  <p className="text-gray-500 dark:text-white/60 text-sm">Generate blogs, code, images, and social copy in one click.</p>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Large Card 2 */}
          <motion.div variants={itemVariants} className="md:col-span-2 h-full">
            <Card className="h-full group relative overflow-hidden bg-white dark:bg-[#12141D] border-gray-200 dark:border-white/5 hover:border-indigo-500/50 transition-all duration-500">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-500/5 rounded-full blur-[80px] group-hover:bg-indigo-500/10 transition-all duration-500 pointer-events-none" />
              <div className="relative z-10 flex flex-col md:flex-row h-full gap-6 items-center">
                <div className="flex-1 p-2">
                  <div className="w-14 h-14 rounded-2xl bg-indigo-50 dark:bg-indigo-500/20 flex items-center justify-center text-indigo-500 text-3xl mb-6">
                    <RiBarChartLine />
                  </div>
                  <h3 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">Smart Analytics</h3>
                  <p className="text-gray-500 dark:text-white/60 leading-relaxed">Track your generation history, monitor credit usage in real-time, and analyze what content performs best for your target audience.</p>
                </div>
                <div className="flex-1 w-full h-48 md:h-full bg-gray-50 dark:bg-white/5 rounded-xl border border-gray-100 dark:border-white/10 relative overflow-hidden">
                   {/* Dummy Chart UI */}
                   <div className="absolute inset-x-0 bottom-0 flex items-end justify-around px-4 h-full pt-8">
                     {[40, 70, 45, 90, 65, 100, 80].map((h, i) => (
                        <motion.div 
                          key={i} 
                          initial={{ height: 0 }} 
                          whileInView={{ height: `${h}%` }} 
                          transition={{ duration: 0.8, delay: i * 0.1 }}
                          className="w-1/12 bg-indigo-500/20 dark:bg-indigo-500/40 rounded-t-sm relative group-hover:bg-indigo-500/40 dark:group-hover:bg-indigo-500/60 transition-colors"
                        >
                          <div className="absolute top-0 inset-x-0 h-1 bg-indigo-500" />
                        </motion.div>
                     ))}
                   </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </motion.div>
      </section>

      {/* How it Works */}
      <section className="section-padding bg-gray-50/50 dark:bg-white/[0.02] border-y border-gray-200 dark:border-white/5">
        <div className="container-max">
           <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">How it <span className="text-gradient">works</span></h2>
            <p className="text-gray-500 dark:text-white/60 text-lg">Three simple steps to generate production-ready content.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-[28px] left-[15%] right-[15%] h-[2px] bg-gradient-to-r from-accent-purple via-accent-blue to-accent-purple opacity-20" />
            
            {[
              { step: '01', icon: RiPenNibLine, title: 'Input Context', desc: 'Describe what you need in plain english. The more details, the better the output.' },
              { step: '02', icon: RiMagicLine, title: 'AI Generation', desc: 'Our advanced models process your request and generate highly accurate content.' },
              { step: '03', icon: RiCodeBoxLine, title: 'Export & Deploy', desc: 'Review, edit, and export to markdown, HTML, or copy directly to your project.' },
            ].map((item, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className="relative z-10 flex flex-col items-center text-center p-6"
              >
                <div className="w-14 h-14 rounded-full bg-white dark:bg-[#12141D] border-2 border-accent-purple text-accent-purple flex items-center justify-center text-2xl font-black mb-6 shadow-[0_0_20px_rgba(139,92,246,0.2)]">
                  {item.step}
                </div>
                <div className="w-12 h-12 bg-gray-100 dark:bg-white/5 rounded-xl flex items-center justify-center text-gray-600 dark:text-white/80 text-2xl mb-4">
                  <item.icon />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">{item.title}</h3>
                <p className="text-gray-500 dark:text-white/60">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding container-max">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">Loved by <span className="text-gradient">innovators</span></h2>
          <p className="text-gray-500 dark:text-white/60 text-lg">See what creators are saying about our platform.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { name: "Sarah Jenkins", role: "Content Lead @ TechGrowth", text: "This tool has completely revolutionized our content pipeline. We went from writing 2 articles a week to 15, without sacrificing any quality." },
            { name: "David Chen", role: "Indie Hacker", text: "The API integration is flawless. I plugged it into my Next.js app in 10 minutes and the generated content is incredibly accurate." },
            { name: "Elena Rodriguez", role: "Marketing Director", text: "I've tried every AI writer out there. This is the only one that truly understands brand voice and strictly follows the context provided." },
          ].map((review, i) => (
            <motion.div 
               key={i}
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card className="h-full bg-white dark:bg-[#12141D] border-gray-200 dark:border-white/5 hover:border-gray-300 dark:hover:border-white/10 transition-colors">
                <div className="flex gap-1 mb-4 text-yellow-400">
                  {[...Array(5)].map((_, j) => <RiStarFill key={j} />)}
                </div>
                <p className="text-gray-600 dark:text-white/70 italic mb-6 leading-relaxed">"{review.text}"</p>
                <div className="flex items-center gap-3 mt-auto">
                   <div className="w-10 h-10 rounded-full bg-gradient-to-r from-accent-purple to-accent-blue" />
                   <div>
                     <h4 className="font-bold text-gray-900 dark:text-white text-sm">{review.name}</h4>
                     <p className="text-xs text-gray-500 dark:text-white/50">{review.role}</p>
                   </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-gray-50/50 dark:bg-white/[0.02] border-y border-gray-200 dark:border-white/5">
        <div className="container-max max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">Frequently Asked <span className="text-gradient">Questions</span></h2>
          </div>
          <div className="space-y-4">
            {[
              { q: 'Is the generated content unique and SEO friendly?', a: 'Yes. Our models are specifically tuned to output highly unique, plagiarism-free content that adheres to on-page SEO best practices.' },
              { q: 'Can I cancel my subscription at any time?', a: 'Absolutely. There are no lock-in contracts. You can cancel your monthly subscription at any time from your account dashboard.' },
              { q: 'Do you offer an API for developers?', a: 'Yes! Our Pro and Enterprise plans come with full API access, allowing you to integrate our content engine directly into your own applications.' },
              { q: 'What happens if I run out of credits?', a: 'If you are on the free plan, your credits reset at the beginning of each billing cycle. You can always upgrade to Pro for unlimited generation.' }
            ].map((faq, i) => (
              <Card key={i} className="bg-white dark:bg-[#12141D] border-gray-200 dark:border-white/5 hover:border-accent-purple/30 transition-colors cursor-pointer" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-gray-900 dark:text-white">{faq.q}</h3>
                  <div className="text-gray-400 dark:text-white/50">
                    {openFaq === i ? <RiSubtractLine /> : <RiAddCircleLine />}
                  </div>
                </div>
                {openFaq === i && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="mt-4 text-gray-500 dark:text-white/60 text-sm leading-relaxed"
                  >
                    {faq.a}
                  </motion.div>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Enhanced */}
      <section className="section-padding container-max">
         <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">Simple, Transparent <span className="text-gradient">Pricing</span></h2>
          <p className="text-gray-500 dark:text-white/60 font-medium mb-8">Choose the plan that's right for you.</p>
          <div className="inline-flex rounded-full bg-gray-100 dark:bg-white/5 p-1 border border-gray-200 dark:border-white/10">
             <button className="px-6 py-2 rounded-full bg-white dark:bg-white/10 shadow-sm text-sm font-bold text-gray-900 dark:text-white">Monthly</button>
             <button className="px-6 py-2 rounded-full text-sm font-semibold text-gray-500 dark:text-white/50 hover:text-gray-900 dark:hover:text-white transition-colors">Annually <span className="text-xs text-accent-purple ml-1">Save 20%</span></button>
          </div>
        </div>
        <div className="container-max grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
           <Card className="flex flex-col h-full bg-white dark:bg-[#12141D] border-gray-200 dark:border-white/5 shadow-xl dark:shadow-none">
             <h3 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">Hobby</h3>
             <div className="text-4xl font-black mb-6 text-gray-900 dark:text-white">₹0 <span className="text-lg font-medium text-gray-400 dark:text-white/40">/month</span></div>
             <ul className="space-y-4 mb-8 flex-1">
               <li className="flex items-center gap-2 text-gray-600 dark:text-white/70 font-medium"><RiCheckLine className="text-green-500 text-xl" /> 10 Credits / month</li>
               <li className="flex items-center gap-2 text-gray-600 dark:text-white/70 font-medium"><RiCheckLine className="text-green-500 text-xl" /> Basic AI Model</li>
               <li className="flex items-center gap-2 text-gray-600 dark:text-white/70 font-medium"><RiCheckLine className="text-green-500 text-xl" /> Standard Templates</li>
               <li className="flex items-center gap-2 text-gray-400 dark:text-white/30 font-medium line-through"><RiCheckLine className="text-gray-300 dark:text-white/20 text-xl" /> API Access</li>
             </ul>
             <Link to="/register">
               <Button variant="outline" className="w-full shadow-sm text-gray-700 border-gray-300 hover:bg-gray-50 dark:text-white dark:border-white/20 dark:hover:bg-white/5">Start for Free</Button>
             </Link>
           </Card>

           <Card className="flex flex-col h-full relative bg-purple-50/50 dark:bg-accent-purple/5 border-2 border-accent-purple shadow-2xl shadow-purple-500/10 dark:shadow-accent-purple/20 scale-105">
             <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-premium-gradient rounded-full px-4 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-md">Most Popular</div>
             <h3 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">Pro</h3>
             <div className="text-4xl font-black mb-6 text-gray-900 dark:text-white">₹499 <span className="text-lg font-medium text-gray-400 dark:text-white/40">/month</span></div>
             <ul className="space-y-4 mb-8 flex-1">
               <li className="flex items-center gap-2 text-gray-900 dark:text-white font-medium"><RiCheckLine className="text-accent-purple text-xl" /> Unlimited Generation</li>
               <li className="flex items-center gap-2 text-gray-900 dark:text-white font-medium"><RiCheckLine className="text-accent-purple text-xl" /> GPT-4 Turbo Access</li>
               <li className="flex items-center gap-2 text-gray-900 dark:text-white font-medium"><RiCheckLine className="text-accent-purple text-xl" /> Custom Brand Voice</li>
               <li className="flex items-center gap-2 text-gray-900 dark:text-white font-medium"><RiCheckLine className="text-accent-purple text-xl" /> Full API Access</li>
             </ul>
             <Link to="/register">
               <Button className="w-full shadow-lg shadow-blue-500/20 group">
                 Upgrade Now 
                 <RiArrowRightLine className="inline-block ml-2 group-hover:translate-x-1 transition-transform" />
               </Button>
             </Link>
           </Card>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
};

export default LandingPage;
