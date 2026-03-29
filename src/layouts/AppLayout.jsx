import { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  RiDashboardLine,
  RiMagicLine,
  RiHistoryLine,
  RiBankCardLine,
  RiLogoutBoxRLine,
  RiMenu4Line,
  RiCloseLine,
  RiUser3Line,
  RiSunLine,
  RiMoonLine
} from 'react-icons/ri';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../store/slices/authSlice';
import { useTheme } from '../context/ThemeContext';
import { clsx } from 'clsx';

const SidebarItem = ({ to, icon: Icon, label, onClick }) => (
  <NavLink
    to={to}
    onClick={onClick}
    className={({ isActive }) => clsx(
      'flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group',
      isActive
        ? 'bg-premium-gradient text-white shadow-md hover:shadow-lg dark:hover:shadow-none dark:shadow-lg dark:shadow-accent-purple/20'
        : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100 dark:text-white/60 dark:hover:text-white dark:hover:bg-white/5'
    )}
  >
    <Icon className="text-xl" />
    <span className="font-medium">{label}</span>
  </NavLink>
);

const AppLayout = () => {
  const { sidebarOpen, setSidebarOpen, toggleSidebar, theme, toggleTheme } = useTheme();
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const navItems = [
    { to: '/dashboard', icon: RiDashboardLine, label: 'Dashboard' },
    { to: '/dashboard/generate', icon: RiMagicLine, label: 'AI Generator' },
    { to: '/dashboard/history', icon: RiHistoryLine, label: 'History' },
    { to: '/dashboard/billing', icon: RiBankCardLine, label: 'Billing' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark flex transition-colors duration-500">
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex w-72 bg-white dark:bg-transparent border-r border-gray-200 dark:border-white/10 flex-col p-6 fixed inset-y-0 transition-colors duration-500">
        <div className="flex items-center gap-3 mb-10 px-2">
          
          <span className="text-xl font-bold tracking-tight text-gray-900 dark:text-main transition-colors duration-500">AI Content Generator</span>
        </div>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="mb-6 flex items-center justify-between px-4 py-3 rounded-xl bg-gray-100 border border-gray-200 hover:bg-gray-200 dark:bg-white/5 dark:border-white/10 dark:hover:bg-white/10 transition-all duration-300 group shadow-sm dark:shadow-none"
        >
          <div className="flex items-center gap-3">
            {theme === 'light' ? <RiMoonLine className="text-xl text-accent-blue" /> : <RiSunLine className="text-xl text-yellow-500 dark:text-yellow-400" />}
            <span className="text-sm font-semibold text-gray-700 dark:text-white transition-colors">{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
          </div>
        </button>

        <nav className="flex-1 space-y-2">
          {navItems.map((item) => (
            <SidebarItem key={item.to} {...item} />
          ))}
        </nav>

        <div className="pt-6 border-t border-gray-200 dark:border-white/10 space-y-4 transition-colors duration-500">
          <div className="flex items-center gap-3 px-2">
            <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 flex items-center justify-center text-xl text-accent-purple shadow-sm dark:shadow-none">
              <RiUser3Line />
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-semibold truncate text-gray-900 dark:text-white transition-colors">{user?.name || 'User'}</p>
              <p className="text-xs text-gray-500 dark:text-white/40 truncate transition-colors">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-400/10 transition-all duration-300"
          >
            <RiLogoutBoxRLine className="text-xl" />
            <span className="font-semibold">Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-white/80 dark:bg-[#12141D]/80 border-b border-gray-200 dark:border-white/10 backdrop-blur-md z-40 flex items-center justify-between px-6 transition-colors duration-500">
        <div className="flex items-center gap-3">
          <RiMagicLine className="text-2xl text-accent-primary drop-shadow-[0_2px_4px_rgba(139,92,246,0.3)]" />
          <span className="font-bold text-gray-900 dark:text-white tracking-tight">AI Content</span>
        </div>
        <div className="flex items-center gap-4 text-gray-600 dark:text-white">
          <button onClick={toggleTheme} className="text-xl opacity-80 hover:opacity-100 transition-opacity">
            {theme === 'light' ? <RiMoonLine /> : <RiSunLine className="text-yellow-400" />}
          </button>
          <button onClick={toggleSidebar} className="text-2xl opacity-80 hover:opacity-100 transition-opacity">
            <RiMenu4Line />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 lg:hidden"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 w-80 bg-white dark:bg-[#12141D] shadow-[20px_0_40px_rgba(0,0,0,0.1)] dark:shadow-none border-r border-white/10 z-50 p-6 flex flex-col transition-colors duration-500"
            >
              <div className="flex items-center justify-between mb-10 px-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-premium-gradient flex items-center justify-center text-2xl text-white shadow-md">
                    <RiMagicLine />
                  </div>
                  <span className="text-xl font-bold tracking-tight text-gray-900 dark:text-white transition-colors duration-500">AI Content</span>
                </div>
                <button onClick={() => setSidebarOpen(false)} className="text-2xl text-gray-400 hover:text-gray-900 dark:text-white/50 dark:hover:text-white transition-colors">
                  <RiCloseLine />
                </button>
              </div>

              <nav className="flex-1 space-y-2">
                {navItems.map((item) => (
                  <SidebarItem
                    key={item.to}
                    {...item}
                    onClick={() => setSidebarOpen(false)}
                  />
                ))}
              </nav>

              <div className="pt-6 border-t border-gray-200 dark:border-white/10 space-y-4 transition-colors duration-500">
                <div className="flex items-center gap-3 px-2 mb-4">
                  <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 flex items-center justify-center text-xl text-accent-purple shadow-sm dark:shadow-none">
                    <RiUser3Line />
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-sm font-semibold truncate text-gray-900 dark:text-white transition-colors">{user?.name || 'User'}</p>
                    <p className="text-xs text-gray-500 dark:text-white/40 truncate transition-colors">{user?.email}</p>
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-400/10 transition-all duration-300"
                >
                  <RiLogoutBoxRLine className="text-xl" />
                  <span className="font-semibold">Sign Out</span>
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 lg:ml-72 p-6 lg:p-10 mt-16 lg:mt-0">
        <div className="container-max">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AppLayout;
