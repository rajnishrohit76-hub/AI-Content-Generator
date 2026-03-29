import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  RiVipCrownLine, 
  RiCheckDoubleLine, 
  RiFlashlightLine, 
  RiSecurePaymentLine,
  RiQuestionLine,
  RiMagicLine,
  RiCloseLine
} from 'react-icons/ri';
import { useDispatch, useSelector } from 'react-redux';
import { createOrderThunk, verifyPaymentThunk } from '../store/thunks/paymentThunks';
import { getMeThunk } from '../store/thunks/authThunks';
import { initializePayment } from '../services/paymentService';
import toast from 'react-hot-toast';

const Billing = () => {
  const [loadingPlan, setLoadingPlan] = useState(null);
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  
  useEffect(() => {
    dispatch(getMeThunk());
  }, [dispatch]);

  const isPro = user?.plan === 'pro';

  const handleUpgrade = async (planId) => {
    if (planId === 'free') return;
    if (user?.plan === 'pro') return toast.error('You are already on the Pro plan!');

    setLoadingPlan(planId);
    try {
      const order = await dispatch(createOrderThunk(planId)).unwrap();
      
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY || 'rzp_test_your_key_here',
        amount: order.amount,
        currency: order.currency,
        name: 'AI SaaS Content',
        description: `Upgrade to Professional Plan`,
        order_id: order.id,
        handler: async (response) => {
          try {
            await dispatch(verifyPaymentThunk({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            })).unwrap();
            
            toast.success('Successfully upgraded to Pro! Welcome aboard.');
            dispatch(getMeThunk()); // Refresh user state
          } catch (err) {
            toast.error('Payment verification failed');
          }
        },
        prefill: {
          name: user?.name,
          email: user?.email,
        },
        theme: {
          color: '#8B5CF6',
        },
      };

      await initializePayment(options);
    } catch (error) {
      toast.error(error || 'Failed to initiate payment');
    } finally {
      setLoadingPlan(null);
    }
  };

  return (
    <div className="relative min-h-[80vh] w-full max-w-7xl mx-auto space-y-16 pb-12">
      {/* Ambient background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#8B5CF6]/15 blur-[120px] rounded-full pointer-events-none"></div>

      <AnimatePresence mode="wait">
        {isPro ? (
          <motion.div
            key="pro-dashboard"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-4xl mx-auto relative z-10 pt-10"
          >
            <div className="absolute -inset-[2px] rounded-3xl bg-gradient-to-tr from-[#8B5CF6] via-[#1488fc] to-[#8B5CF6] opacity-30 blur-xl pointer-events-none" />
            <div className="absolute -inset-[1px] rounded-3xl bg-gradient-to-tr from-[#8B5CF6] to-[#1488fc] pointer-events-none" />
            <div className="relative bg-white dark:bg-[#0f0f11] ring-1 ring-black/5 dark:ring-white/[0.08] shadow-xl dark:shadow-[0_20px_50px_rgba(139,92,246,0.2)] rounded-3xl p-10 sm:p-16 flex flex-col items-center text-center overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-100/50 dark:from-[#8B5CF6]/20 via-transparent to-transparent pointer-events-none" />
              
              <div className="relative z-10 size-28 bg-gradient-to-tr from-[#8B5CF6]/10 to-[#1488fc]/10 dark:from-[#8B5CF6]/20 dark:to-[#1488fc]/20 rounded-full flex items-center justify-center mx-auto mb-8 ring-1 ring-[#8B5CF6]/30 shadow-[0_0_40px_rgba(139,92,246,0.1)] dark:shadow-[0_0_40px_rgba(139,92,246,0.3)]">
                <RiVipCrownLine className="text-6xl text-yellow-500 dark:text-yellow-400 drop-shadow-[0_0_15px_rgba(250,204,21,0.5)]" />
              </div>
              
              <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4 tracking-tight relative z-10">
                Professional <span className="bg-gradient-to-r from-[#8B5CF6] to-[#1488fc] bg-clip-text text-transparent italic">Active</span>
              </h2>
              <p className="text-gray-600 dark:text-[#a0a0a5] text-lg max-w-2xl mx-auto mb-12 leading-relaxed relative z-10">
                You have unlocked the full power of the AI Content Generator. Enjoy unlimited generative credits, priority API access, and all premium workflow tools.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full max-w-3xl relative z-10">
                 {[
                   { icon: RiMagicLine, label: 'Generations', value: 'Unlimited' },
                   { icon: RiFlashlightLine, label: 'Model Access', value: 'GPT-4 Turbo' },
                   { icon: RiQuestionLine, label: 'Support Tier', value: 'Priority VIP' }
                 ].map((stat, i) => (
                   <div key={i} className="bg-gray-50 dark:bg-white/[0.03] ring-1 ring-black/5 dark:ring-white/[0.08] rounded-2xl p-6 flex flex-col items-center justify-center gap-3 hover:bg-gray-100 dark:hover:bg-white/[0.05] transition-colors">
                      <stat.icon className="size-8 text-[#8B5CF6]" />
                      <div>
                        <div className="text-[11px] font-bold tracking-wider text-gray-500 dark:text-[#6a6a6f] uppercase mb-1">{stat.label}</div>
                        <div className="text-lg font-bold text-gray-900 dark:text-white tracking-tight">{stat.value}</div>
                      </div>
                   </div>
                 ))}
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="upgrade-grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="w-full relative z-10"
          >
            <div className="text-center max-w-2xl mx-auto mb-16 relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 hover:bg-gray-100 dark:hover:bg-white/[0.05] transition-colors rounded-full bg-white dark:bg-[#1e1e22] ring-1 ring-black/5 dark:ring-white/[0.08] mb-6 shadow-sm dark:shadow-[0_2px_10px_rgba(0,0,0,0.4)]">
                <RiCheckDoubleLine className="text-gray-500 dark:text-[#a0a0a5] size-4" />
                <span className="text-[13px] text-gray-500 dark:text-[#a0a0a5] font-semibold tracking-wide uppercase">Current Plan: Starter (Free)</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight text-gray-900 dark:text-white">Upgrade to <span className="bg-gradient-to-r from-[#8B5CF6] via-[#a855f7] to-[#1488fc] bg-clip-text text-transparent italic">Pro</span></h1>
              <p className="text-gray-500 dark:text-[#8a8a8f] text-lg max-w-lg mx-auto leading-relaxed">Scale your content creation entirely with unlimited generative AI credits. No hidden fees, cancel anytime.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto px-4 relative z-10">
              
              {/* STARTER PLAN */}
              <div className="relative w-full group h-full cursor-default">
                <div className="absolute -inset-[1px] rounded-[2rem] bg-gradient-to-b from-black/5 dark:from-white/[0.12] to-transparent pointer-events-none" />
                <div className="relative h-full flex flex-col bg-white dark:bg-[#1e1e22] ring-1 ring-black/5 dark:ring-white/[0.08] shadow-lg dark:shadow-[0_8px_30px_rgba(0,0,0,0.4)] p-8 sm:p-10 rounded-[2rem] z-20">
                  <div className="flex justify-between items-start mb-8">
                    <div>
                      <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 tracking-tight">Starter</h3>
                      <p className="text-gray-500 dark:text-[#6a6a6f] text-sm font-semibold tracking-wide uppercase">10 Credits / Month</p>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-gray-50 dark:bg-white/[0.04] ring-1 ring-black/5 dark:ring-white/[0.05]">
                      <RiFlashlightLine className="size-6 text-gray-400 dark:text-[#8a8a8f]" />
                    </div>
                  </div>

                  <div className="flex items-baseline gap-1.5 mb-10">
                    <span className="text-5xl font-black text-gray-900 dark:text-white">₹0</span>
                    <span className="text-gray-500 dark:text-[#6a6a6f] text-lg font-medium">/month</span>
                  </div>

                  <div className="space-y-4 mb-12 flex-1">
                    {['Basic AI Model Access', '7-Day Generation History', 'Standard Community Support'].map((feature, i) => (
                      <div key={i} className="flex items-center gap-4 text-[15px] font-medium text-gray-600 dark:text-[#a0a0a5]">
                        <RiCheckDoubleLine className="text-gray-400 dark:text-[#8a8a8f] size-5" />
                        {feature}
                      </div>
                    ))}
                    {['GPT-4 Turbo Engine', 'Lifetime History Access'].map((feature, i) => (
                      <div key={i} className="flex items-center gap-4 text-[15px] font-medium text-gray-400 dark:text-[#5a5a5f]">
                        <RiCloseLine className="text-gray-300 dark:text-[#5a5a5f] size-5" />
                        {feature}
                      </div>
                    ))}
                  </div>

                  <button
                    disabled
                    className="w-full py-4 text-[15px] font-bold rounded-xl bg-gray-50 dark:bg-white/[0.03] text-gray-400 dark:text-[#6a6a6f] ring-1 ring-inset ring-black/5 dark:ring-white/[0.05] cursor-not-allowed"
                  >
                    Active Plan
                  </button>
                </div>
              </div>

              {/* PROFESSIONAL PLAN */}
              <div className="relative w-full group h-full lg:scale-105 z-30">
                <div className="absolute -inset-[3px] rounded-[2rem] bg-gradient-to-br from-[#8B5CF6] via-[#1488fc] to-[#8B5CF6] opacity-40 blur-lg pointer-events-none transition-opacity duration-500 group-hover:opacity-70" />
                <div className="absolute -inset-[1px] rounded-[2rem] bg-gradient-to-br from-[#8B5CF6] via-[#1488fc] to-[#8B5CF6] pointer-events-none" />
                
                <div className="relative h-full flex flex-col bg-white dark:bg-[#0f0f11] ring-1 ring-[#8B5CF6]/30 shadow-2xl dark:shadow-[0_20px_50px_rgba(139,92,246,0.2)] hover:shadow-[0_20px_60px_rgba(139,92,246,0.3)] dark:hover:shadow-[0_20px_60px_rgba(139,92,246,0.4)] transition-shadow duration-500 p-8 sm:p-10 rounded-[2rem] z-20 overflow-hidden">
                  <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-purple-100/40 dark:from-[#8B5CF6]/25 via-transparent to-transparent pointer-events-none" />
                  
                  <div className="absolute -top-px left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#8B5CF6] to-[#1488fc] text-white text-[10px] font-bold uppercase py-1.5 px-5 rounded-b-xl tracking-widest shadow-[0_4px_15px_rgba(139,92,246,0.5)]">
                    Most Popular
                  </div>
                  
                  <div className="flex justify-between items-start mb-8 mt-4">
                    <div>
                      <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 tracking-tight">Professional</h3>
                      <p className="text-[#8B5CF6] text-sm font-bold tracking-wide uppercase">Unlimited Credits</p>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-[#8B5CF6]/10 dark:bg-[#8B5CF6]/15 ring-1 ring-[#8B5CF6]/30 shadow-[0_0_20px_rgba(139,92,246,0.2)] dark:shadow-[0_0_20px_rgba(139,92,246,0.3)]">
                      <RiVipCrownLine className="size-6 text-[#a855f7]" />
                    </div>
                  </div>

                  <div className="flex items-baseline gap-1.5 mb-10">
                    <span className="text-5xl font-black text-gray-900 dark:text-white">₹499</span>
                    <span className="text-gray-500 dark:text-[#8a8a8f] text-lg font-medium">/month</span>
                  </div>

                  <div className="space-y-5 mb-12 flex-1 relative z-10">
                    {[
                      'Unlimited Content Generation',
                      'GPT-4 Turbo & Gemini 2.0 Access',
                      'Lifetime History Retention',
                      'Priority VIP Support',
                      'Custom AI Templates'
                    ].map((feature, i) => (
                      <div key={i} className="flex items-center gap-4 text-[15px] font-semibold text-gray-700 dark:text-white">
                        <div className="size-5 rounded-full bg-[#8B5CF6]/10 dark:bg-[#8B5CF6]/20 flex items-center justify-center ring-1 ring-[#8B5CF6]/40 shrink-0">
                           <RiCheckDoubleLine className="text-[#a855f7] size-3" />
                        </div>
                        {feature}
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => handleUpgrade('pro')}
                    disabled={loadingPlan === 'pro'}
                    className="relative w-full py-4 text-[15px] font-bold rounded-xl text-white bg-[#8B5CF6] hover:bg-[#7c3aed] transition-colors active:scale-95 shadow-[0_4px_20px_rgba(139,92,246,0.5)] overflow-hidden group/btn"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:animate-[shimmer_1.5s_infinite]" />
                    <span className="relative z-10">{loadingPlan === 'pro' ? 'Processing Secure Payment...' : 'Upgrade to Pro'}</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trust & Security Section */}
      <div className="max-w-5xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 border-t border-gray-100 dark:border-white/[0.08] mt-16">
          {[
            { icon: RiSecurePaymentLine, title: 'Secure Payments', desc: 'PCI-DSS compliant checkout powered securely by Razorpay.' },
            { icon: RiQuestionLine, title: '24/7 Support', desc: 'Need help? Our dedicated team is always here to assist you.' },
            { icon: RiFlashlightLine, title: 'Instant Activation', desc: 'Your premium features are unlocked immediately after payment.' }
          ].map((item, i) => (
            <div key={i} className="text-center group p-8 rounded-3xl hover:bg-gray-50 dark:hover:bg-white/[0.02] transition-colors ring-1 ring-transparent hover:ring-black/5 dark:hover:ring-white/[0.05]">
              <div className="w-14 h-14 bg-white dark:bg-[#1e1e22] ring-1 ring-black/5 dark:ring-white/[0.08] rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:bg-[#8B5CF6]/5 dark:group-hover:bg-[#8B5CF6]/10 group-hover:ring-[#8B5CF6]/20 dark:group-hover:ring-[#8B5CF6]/30 transition-all duration-300 shadow-sm dark:shadow-[0_4px_15px_rgba(0,0,0,0.3)]">
                <item.icon className="text-[28px] text-gray-400 dark:text-[#8a8a8f] group-hover:text-[#a855f7] transition-colors" />
              </div>
              <h4 className="font-bold text-gray-900 dark:text-white mb-2 text-[17px] tracking-tight">{item.title}</h4>
              <p className="text-[14px] text-gray-500 dark:text-[#8a8a8f] leading-relaxed font-medium">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      
    </div>
  );
};

export default Billing;
