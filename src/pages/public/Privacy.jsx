import { motion } from 'framer-motion';
import PublicNavbar from '../../components/layout/PublicNavbar';
import PublicFooter from '../../components/layout/PublicFooter';

const Privacy = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0B0F19] transition-colors duration-500 flex flex-col">
      <PublicNavbar />
      <main className="flex-1 w-full pt-32 pb-20">
        <div className="container-max px-6 max-w-4xl mx-auto">
          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.5 }}
             className="bg-white dark:bg-[#12141D] border border-gray-200 dark:border-white/10 rounded-2xl p-8 md:p-12 shadow-sm"
          >
            <div className="mb-10 text-center">
              <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4 tracking-tight">Privacy Policy</h1>
              <p className="text-gray-500 dark:text-white/60">Last updated: March 2026</p>
            </div>
            
            <div className="prose prose-gray dark:prose-invert max-w-none text-gray-600 dark:text-white/70">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-8 mb-4">1. Introduction</h2>
              <p className="mb-4 leading-relaxed">
                Welcome to the AI Content Generator. We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website and tell you about your privacy rights and how the law protects you.
              </p>

              <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-8 mb-4">2. The Data We Collect About You</h2>
              <p className="mb-4 leading-relaxed">
                Personal data, or personal information, means any information about an individual from which that person can be identified. We may collect, use, store and transfer different kinds of personal data about you which we have grouped together as follows:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li><strong>Identity Data</strong> includes first name, last name, username or similar identifier.</li>
                <li><strong>Contact Data</strong> includes email address and billing addresses.</li>
                <li><strong>Financial Data</strong> includes payment card details (processed securely via Stripe or Razorpay).</li>
                <li><strong>Transaction Data</strong> includes details about payments to and from you.</li>
                <li><strong>Usage Data</strong> includes information about how you use our AI text generator and prompts you submit.</li>
              </ul>

              <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-8 mb-4">3. How We Use Your Data</h2>
              <p className="mb-4 leading-relaxed">
                We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li>Where we need to perform the contract we are about to enter into or have entered into with you (e.g. generating the content you requested).</li>
                <li>Where it is necessary for our legitimate interests (or those of a third party) and your interests and fundamental rights do not override those interests.</li>
                <li>Where we need to comply with a legal obligation.</li>
              </ul>

              <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-8 mb-4">4. Data Security</h2>
              <p className="mb-4 leading-relaxed">
                We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorized way, altered or disclosed. For our AI models, we do not use your proprietary generated content or prompts to train public AI models without your explicit consent.
              </p>

              <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-8 mb-4">5. Your Legal Rights</h2>
              <p className="mb-4 leading-relaxed">
                Under certain circumstances, you have rights under data protection laws in relation to your personal data, including the right to request access, correction, erasure, restriction, transfer, to object to processing, to portability of data and (where the lawful ground of processing is consent) to withdraw consent.
              </p>
            </div>
          </motion.div>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
};

export default Privacy;
