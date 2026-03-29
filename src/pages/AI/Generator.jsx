import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RiMagicLine, RiFileCopyLine, RiCheckLine } from 'react-icons/ri';
import { useDispatch, useSelector } from 'react-redux';
import { generateContentThunk } from '../../store/thunks/aiThunks';
import { clearGeneratedContent } from '../../store/slices/aiSlice';
import Card from '../../components/ui/Card';
import toast from 'react-hot-toast';
import { BoltStyleChat } from '../../components/ui/bolt-style-chat';

const AIContentGenerator = () => {
  const [copied, setCopied] = useState(false);
  const dispatch = useDispatch();
  const { generatedContent, loading, error } = useSelector((state) => state.ai);

  useEffect(() => {
    return () => dispatch(clearGeneratedContent());
  }, [dispatch]);

  useEffect(() => {
    if (error) toast.error(error);
  }, [error]);

  const handleGenerate = (message) => {
    if (!message.trim()) return toast.error('Please enter a prompt');
    dispatch(generateContentThunk(message));
  };

  const copyToClipboard = () => {
    const textToCopy = generatedContent?.text || generatedContent?.result;
    if (!textToCopy) return;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    toast.success('Copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-10">
      <BoltStyleChat 
        onSend={handleGenerate} 
        loading={loading}
        hasResult={!!(generatedContent?.text || generatedContent?.result) || loading}
        title="What will you"
        subtitle="Create stunning articles, emails & copy by chatting with AI."
        announcementText="Powered by Premium AI Models"
        placeholder="e.g. Write a compelling product description for a premium AI tool..."
      >
        {/* Output Section */}
        <AnimatePresence>
          {(generatedContent?.text || generatedContent?.result) && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: 'spring', damping: 20 }}
              className="relative w-full"
            >
              {/* Perfect match to the input box border glow */}
              <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-b from-black/5 dark:from-white/[0.08] to-transparent pointer-events-none" />
              
              <div className="relative overflow-hidden bg-white dark:bg-[#1e1e22] ring-1 ring-black/5 dark:ring-white/[0.08] shadow-lg dark:shadow-[0_0_0_1px_rgba(255,255,255,0.05),0_2px_20px_rgba(0,0,0,0.4)] p-6 sm:p-8 rounded-2xl z-20 mx-auto">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#1488fc]/5 dark:bg-[#1488fc]/10 flex items-center justify-center text-[#1488fc] ring-1 ring-[#1488fc]/20 shadow-[0_0_15px_rgba(20,136,252,0.1)] dark:shadow-[0_0_15px_rgba(20,136,252,0.15)]">
                      <RiMagicLine className="size-5" />
                    </div>
                    <div>
                        <span className="font-bold text-gray-900 dark:text-white block text-[15px]">Generated Content</span>
                        <span className="text-xs text-gray-500 dark:text-[#8a8a8f]">Review and copy your result</span>
                    </div>
                  </div>
                  <button
                    onClick={copyToClipboard}
                    className="flex items-center gap-2 text-sm text-gray-500 dark:text-[#8a8a8f] hover:text-gray-900 dark:hover:text-white bg-gray-50 dark:bg-white/[0.02] hover:bg-gray-100 dark:hover:bg-white/[0.06] transition-all px-4 py-2.5 rounded-xl ring-1 ring-black/5 dark:ring-white/[0.08] active:scale-95"
                  >
                    {copied ? <RiCheckLine className="text-green-500 dark:text-green-400 size-4" /> : <RiFileCopyLine className="size-4" />}
                    <span className="hidden sm:inline font-medium">{copied ? 'Copied' : 'Copy Text'}</span>
                  </button>
                </div>
                
                <div className="prose prose-invert max-w-none">
                  <p className="text-gray-700 dark:text-[#a0a0a5] leading-relaxed whitespace-pre-wrap text-[15px]">
                    {generatedContent.text || generatedContent.result}
                  </p>
                </div>

                <div className="mt-10 pt-5 border-t border-gray-100 dark:border-white/[0.08] flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-gray-400 dark:text-[#6a6a6f]">
                  <span className="flex items-center gap-1.5"><RiMagicLine className="size-3.5" /> Selected AI Model</span>
                  <span>Time: {generatedContent.duration || '0.8s'}</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Loading Placeholder */}
        <AnimatePresence>
          {loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full relative"
            >
               <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-b from-black/5 dark:from-white/[0.08] to-transparent pointer-events-none" />
               <div className="relative overflow-hidden bg-white dark:bg-[#1e1e22] ring-1 ring-black/5 dark:ring-white/[0.08] shadow-lg dark:shadow-[0_0_0_1px_rgba(255,255,255,0.05),0_2px_20px_rgba(0,0,0,0.4)] p-6 sm:p-8 rounded-2xl z-20 mx-auto">
                  <div className="flex items-center gap-3 mb-8">
                     <div className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-white/[0.04] ring-1 ring-black/5 dark:ring-white/[0.08] flex items-center justify-center animate-pulse" />
                     <div className="h-4 w-32 bg-gray-200 dark:bg-white/[0.04] rounded-full animate-pulse" />
                  </div>
                  <div className="space-y-5">
                    <div className="h-3 bg-gray-200 dark:bg-white/[0.04] rounded-full animate-pulse w-full" />
                    <div className="h-3 bg-gray-200 dark:bg-white/[0.04] rounded-full animate-pulse w-full" />
                    <div className="h-3 bg-gray-200 dark:bg-white/[0.04] rounded-full animate-pulse w-5/6" />
                    <div className="h-3 bg-gray-200 dark:bg-white/[0.04] rounded-full animate-pulse w-4/6" />
                  </div>
               </div>
            </motion.div>
          )}
        </AnimatePresence>
      </BoltStyleChat>
    </div>
  );
};

export default AIContentGenerator;
