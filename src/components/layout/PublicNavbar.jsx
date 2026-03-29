import { Link } from 'react-router-dom';
import { RiSunLine, RiMoonLine } from 'react-icons/ri';
import Button from '../ui/Button';
import { useTheme } from '../../context/ThemeContext';

const PublicNavbar = () => {
  const { theme, toggleTheme } = useTheme();

  return (
      <div className="fixed top-0 left-0 right-0 z-50 bg-white/70 dark:bg-[#12141D]/70 backdrop-blur-xl border-b border-gray-200 dark:border-white/5 transition-all duration-300 shadow-sm">
        <nav className="container-max px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/" className="text-xl font-bold text-gray-900 dark:text-white">AI Content Generator</Link>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-full bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-600 dark:text-white/70 hover:text-gray-900 dark:hover:text-white transition-all duration-300 shadow-sm dark:shadow-none mr-2"
            >
              {theme === 'light' ? <RiMoonLine className="text-lg" /> : <RiSunLine className="text-lg text-yellow-500 dark:text-yellow-400" />}
            </button>
            <Link to="/login" className="text-gray-600 dark:text-white/70 hover:text-gray-900 dark:hover:text-white transition-colors font-semibold">Log in</Link>
            <Link to="/register">
              <Button size="sm">Get Started</Button>
            </Link>
          </div>
        </nav>
      </div>
  );
};
export default PublicNavbar;
