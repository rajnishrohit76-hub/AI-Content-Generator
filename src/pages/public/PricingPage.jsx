import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  RiCheckLine, RiCloseLine, RiAddCircleLine, RiSubtractLine, RiStarFill, RiMagicLine
} from 'react-icons/ri';
import PublicNavbar from '../../components/layout/PublicNavbar';
import PublicFooter from '../../components/layout/PublicFooter';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import { FallingPattern } from '../../components/ui/falling-pattern';

const PricingPage = () => {
  const [isAnnual, setIsAnnual] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const plans = [
    {
      name: 'Hobby',
      description: 'Perfect for exploring our AI capabilities.',
      monthlyPrice: 0,
      annualPrice: 0,
      popular: false,
      features: [
        '10 Credits / month',
        'Basic AI Model (GPT-3.5)',
        'Standard Templates',
        'Community Support',
        'Limited History'
      ],
      missingFeatures: [
        'API Access',
        'Custom Brand Voice',
        'Team Collaboration'
      ]
    },
    {
      name: 'Pro',
      description: 'For creators who need more power and volume.',
      monthlyPrice: 499,
      annualPrice: 399,
      popular: true,
      features: [
        'Unlimited Generations',
        'Premium AI (GPT-4 Turbo)',
        'All 50+ Templates',
        'Priority Email Support',
        'Custom Brand Voice',
        'Export to Markdown/HTML'
      ],
      missingFeatures: [
        'Team Collaboration'
      ]
    }
  ];

  const faqs = [
    { q: 'Is there a free trial for the Pro plan?', a: 'We do not offer a time-based free trial, but you can use the Free plan forever to test out the platform before upgrading.' },
    { q: 'What happens when I run out of credits?', a: 'On the Free plan, your credits reset at the start of your billing cycle. On Pro and Enterprise, you have unlimited generations subject to our fair use policy.' },
    { q: 'Can I cancel my subscription at any time?', a: 'Yes, you can cancel your subscription at any time from your billing dashboard. You will retain access to your plan until the end of the current billing cycle.' },
    { q: 'Do you offer refunds?', a: 'We offer a 7-day money-back guarantee if you are not satisfied with the quality of the generated content.' },
    { q: 'How does the annual discount work?', a: 'When you choose annual billing, you pay for the entire year upfront and receive a 20% discount compared to the monthly rate.' }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-[#0B0F19] transition-colors duration-500 flex flex-col overflow-hidden relative">
      <div className="fixed top-20 -left-20 w-[30rem] h-[30rem] bg-accent-purple/10 rounded-full blur-[120px] pointer-events-none -z-10 transform-gpu" />
      <div className="fixed bottom-20 -right-20 w-[40rem] h-[40rem] bg-accent-blue/10 rounded-full blur-[150px] pointer-events-none -z-10 transform-gpu" />

      <PublicNavbar />
      
      <main className="flex-1 w-full z-10 pt-32 pb-20">
        {/* Pricing Header */}
        <div className="container-max text-center relative z-10 mb-16 px-6">
          <motion.h1 
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.6 }}
             className="text-5xl md:text-7xl font-extrabold text-gray-900 dark:text-white mb-6 tracking-tight"
          >
            Simple, transparent <span className="text-gradient">pricing</span>
          </motion.h1>
          <motion.p 
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.6, delay: 0.1 }}
             className="text-xl text-gray-600 dark:text-white/60 max-w-2xl mx-auto leading-relaxed mb-10"
          >
            No hidden fees. No surprise charges. Choose the plan that best fits your content needs and scale whenever you're ready.
          </motion.p>
          
          {/* Billing Toggle */}
          <motion.div 
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ duration: 0.5, delay: 0.2 }}
             className="inline-flex items-center p-1 rounded-full bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 relative"
          >
             <button 
                onClick={() => setIsAnnual(false)}
                className={`relative w-32 py-2.5 text-sm font-bold rounded-full transition-colors z-10 ${!isAnnual ? 'text-gray-900 dark:text-white' : 'text-gray-500 dark:text-white/50 hover:text-gray-700 dark:hover:text-white'}`}
             >
                Monthly
             </button>
             <button 
                onClick={() => setIsAnnual(true)}
                className={`relative w-40 py-2.5 text-sm font-bold rounded-full transition-colors z-10 ${isAnnual ? 'text-gray-900 dark:text-white' : 'text-gray-500 dark:text-white/50 hover:text-gray-700 dark:hover:text-white'}`}
             >
                Annually <span className="text-xs text-accent-purple ml-1">Save 20%</span>
             </button>
             <motion.div 
                className="absolute top-1 bottom-1 w-32 bg-white dark:bg-white/10 shadow-sm rounded-full z-0 pointer-events-none border border-black/5 dark:border-white/5 backdrop-blur-md"
                initial={false}
                animate={{ x: isAnnual ? 128 : 0, width: isAnnual ? 160 : 128 }}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
             />
          </motion.div>
        </div>

        {/* Pricing Cards */}
        <div className="container-max px-6 relative">
          <div className="absolute inset-0 z-0 opacity-20 dark:opacity-40 pointer-events-none">
             <FallingPattern className="h-full [mask-image:radial-gradient(ellipse_100%_100%_at_50%_50%,black_40%,transparent_100%)]" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto relative z-10 items-center">
            {plans.map((plan, i) => (
               <motion.div
                  key={plan.name}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 + (i * 0.1) }}
                  className={`h-full ${plan.popular ? 'lg:-mt-8 lg:mb-8' : ''}`}
               >
                 <Card className={`h-full flex flex-col relative transition-all duration-300 ${plan.popular ? 'bg-purple-50/80 dark:bg-accent-purple/[0.08] border-2 border-accent-purple shadow-2xl shadow-purple-500/10 dark:shadow-accent-purple/20 scale-100 lg:scale-105 z-10' : 'bg-white/80 dark:bg-[#12141D]/90 backdrop-blur-xl border-gray-200 dark:border-white/5 hover:border-gray-300 dark:hover:border-white/10'}`}>
                    {plan.popular && (
                      <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-premium-gradient rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg flex items-center gap-1 shrink-0 whitespace-nowrap">
                        <RiStarFill /> Most Popular
                      </div>
                    )}
                    
                    <div className="p-8 pb-0">
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{plan.name}</h3>
                      <p className="text-sm text-gray-500 dark:text-white/60 h-10">{plan.description}</p>
                      
                      <div className="mt-6 mb-8 flex items-end gap-1">
                        <span className="text-5xl font-black text-gray-900 dark:text-white tracking-tight">
                          ₹{isAnnual ? plan.annualPrice : plan.monthlyPrice}
                        </span>
                        <span className="text-gray-500 dark:text-white/40 mb-1 font-medium">/month</span>
                      </div>
                      
                      <Link to="/register" className="block w-full">
                        <Button 
                          variant={plan.popular ? 'primary' : 'outline'} 
                          className={`w-full justify-center shadow-lg ${plan.popular ? 'shadow-purple-500/25' : 'text-gray-700 border-gray-300 hover:bg-gray-50 dark:text-white dark:border-white/20 dark:hover:bg-white/5'}`}
                        >
                          {plan.monthlyPrice === 0 ? 'Get Started Free' : 'Upgrade Now'}
                        </Button>
                      </Link>
                    </div>

                    <div className="p-8 pt-6 mt-8 border-t border-gray-100 dark:border-white/5 flex-1 bg-gray-50/50 dark:bg-white/[0.02] rounded-b-2xl">
                       <p className="text-sm font-semibold text-gray-900 dark:text-white mb-4">What's included</p>
                       <ul className="space-y-4">
                         {plan.features.map((feature, j) => (
                            <li key={j} className="flex items-start gap-3">
                              <div className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${plan.popular ? 'bg-accent-purple/20 text-accent-purple' : 'bg-green-500/20 text-green-500'}`}>
                                <RiCheckLine className="text-sm" />
                              </div>
                              <span className="text-sm font-medium text-gray-700 dark:text-white/80">{feature}</span>
                            </li>
                         ))}
                         {plan.missingFeatures.map((feature, j) => (
                            <li key={`missing-${j}`} className="flex items-start gap-3 opacity-50">
                              <RiCloseLine className="shrink-0 text-xl text-gray-400 mt-0.5" />
                              <span className="text-sm font-medium text-gray-500 line-through">{feature}</span>
                            </li>
                         ))}
                       </ul>
                    </div>
                 </Card>
               </motion.div>
            ))}
          </div>
        </div>

        {/* Feature Comparison Table */}
        <div className="container-max px-6 mt-32 max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Compare Plans</h2>
            <p className="text-gray-500 dark:text-white/60">Find the perfect blend of features for your workflow.</p>
          </div>
          
          <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#12141D] shadow-xl">
            <table className="w-full text-left min-w-[600px] border-collapse">
               <thead>
                 <tr className="border-b border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5">
                   <th className="p-6 font-semibold text-gray-900 dark:text-white w-1/2 text-lg">Features</th>
                   <th className="p-6 font-bold text-gray-900 dark:text-white text-center w-1/4 text-lg">Hobby</th>
                   <th className="p-6 font-bold text-accent-purple text-center w-1/4 text-lg">Pro</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-gray-100 dark:divide-white/5">
                 {[
                   { feature: 'Monthly Credits', free: '10', pro: 'Unlimited' },
                   { feature: 'AI Model', free: 'Basic (GPT-3.5)', pro: 'GPT-4 Turbo' },
                   { feature: 'Templates', free: 'Basic', pro: 'All 50+' },
                   { feature: 'Brand Voices', free: '1', pro: 'Unlimited' },
                   { feature: 'API Access', free: false, pro: true },
                 ].map((row, i) => (
                   <tr key={i} className="hover:bg-gray-50/50 dark:hover:bg-white/[0.02] transition-colors">
                     <td className="p-6 text-sm font-medium text-gray-700 dark:text-white/80">{row.feature}</td>
                     <td className="p-6 text-sm text-gray-600 dark:text-white/60 text-center relative">
                       <span className="flex justify-center">{typeof row.free === 'boolean' ? (row.free ? <RiCheckLine className="text-green-500 text-2xl" /> : <RiSubtractLine className="text-gray-300 dark:text-white/20 text-xl" />) : row.free}</span>
                     </td>
                     <td className="p-6 text-sm text-gray-900 dark:text-white font-bold text-center bg-purple-50/30 dark:bg-accent-purple/[0.02] relative shadow-[inset_1px_0_0_rgba(139,92,246,0.1),inset_-1px_0_0_rgba(139,92,246,0.1)]">
                       <span className="flex justify-center">{typeof row.pro === 'boolean' ? (row.pro ? <RiCheckLine className="text-accent-purple text-2xl" /> : <RiSubtractLine className="text-gray-300 dark:text-white/20 text-xl" />) : row.pro}</span>
                     </td>
                   </tr>
                 ))}
               </tbody>
            </table>
          </div>
        </div>

        {/* Pricing FAQs */}
        <section className="container-max max-w-3xl mt-32 px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Pricing FAQs</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <Card key={i} className="bg-white dark:bg-[#12141D] border-gray-200 dark:border-white/5 hover:border-accent-purple/30 transition-colors cursor-pointer" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-gray-900 dark:text-white text-base md:text-lg">{faq.q}</h3>
                  <div className="text-gray-400 dark:text-white/50 shrink-0 ml-4">
                    {openFaq === i ? <RiSubtractLine className="text-xl" /> : <RiAddCircleLine className="text-xl" />}
                  </div>
                </div>
                {openFaq === i && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="mt-4 text-gray-500 dark:text-white/60 text-sm md:text-base leading-relaxed"
                  >
                    {faq.a}
                  </motion.div>
                )}
              </Card>
            ))}
          </div>
        </section>

      </main>
      <PublicFooter />
    </div>
  );
};

export default PricingPage;
