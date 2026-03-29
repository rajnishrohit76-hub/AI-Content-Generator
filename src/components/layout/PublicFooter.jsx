import { Link } from 'react-router-dom';
import { RiMagicLine, RiRocketLine, RiBarChartLine } from 'react-icons/ri';
import Button from '../ui/Button';

const PublicFooter = () => {
  return (
      <footer className="pt-20 pb-10 border-t border-gray-200 dark:border-white/5 bg-white dark:bg-[#0B0F19] transition-colors duration-500">
        <div className="container-max px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-premium-gradient flex items-center justify-center text-white text-xl shadow-lg">
                  <RiMagicLine />
                </div>
                <Link to="/" className="font-bold text-xl text-gray-900 dark:text-white tracking-tight">AI Content</Link>
              </div>
              <p className="text-gray-500 dark:text-white/50 text-sm leading-relaxed mb-6">
                The most powerful AI content generation platform designed for modern teams, creators, and developers.
              </p>
              <div className="flex gap-4 text-gray-400 hover:text-gray-900 dark:hover:text-white">
                 <Link to="/" className="transition-colors"><RiRocketLine size={20} /></Link>
                 <Link to="/" className="transition-colors"><RiBarChartLine size={20} /></Link>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-gray-900 dark:text-white mb-6 uppercase tracking-wider text-sm">Product</h4>
              <ul className="space-y-4 text-sm text-gray-500 dark:text-white/50">
                <li><Link to="/features" className="hover:text-accent-purple transition-colors">Features</Link></li>
                <li><Link to="/pricing" className="hover:text-accent-purple transition-colors">Pricing</Link></li>
                <li><Link to="/integrations" className="hover:text-accent-purple transition-colors">Integrations</Link></li>
                <li><Link to="/changelog" className="hover:text-accent-purple transition-colors">Changelog</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-gray-900 dark:text-white mb-6 uppercase tracking-wider text-sm">Company</h4>
              <ul className="space-y-4 text-sm text-gray-500 dark:text-white/50">
                <li><Link to="/about" className="hover:text-accent-purple transition-colors">About Us</Link></li>
                <li><Link to="/careers" className="hover:text-accent-purple transition-colors">Careers</Link></li>
                <li><Link to="/blog" className="hover:text-accent-purple transition-colors">Blog</Link></li>
                <li><Link to="/contact" className="hover:text-accent-purple transition-colors">Contact</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-gray-900 dark:text-white mb-6 uppercase tracking-wider text-sm">Newsletter</h4>
              <p className="text-sm text-gray-500 dark:text-white/50 mb-4">Subscribe to get the latest AI news and product updates.</p>
              <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
                 <input type="email" placeholder="Enter your email" className="w-full px-4 py-2 rounded-lg bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-sm text-gray-900 dark:text-white focus:outline-none focus:border-accent-purple transition-colors" />
                 <Button size="sm" type="submit">Subscribe</Button>
              </form>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-gray-200 dark:border-white/5 text-gray-400 dark:text-white/40 text-xs">
            <p>© 2026 AI Content Generator. All rights reserved.</p>
            <div className="flex gap-6">
              <Link to="/privacy" className="hover:text-gray-900 dark:hover:text-white transition-colors">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-gray-900 dark:hover:text-white transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>
  );
};
export default PublicFooter;
