import PublicNavbar from '../../components/layout/PublicNavbar';
import PublicFooter from '../../components/layout/PublicFooter';

const Terms = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0B0F19] transition-colors duration-500 flex flex-col">
      <PublicNavbar />
      <main className="flex-1 pt-32 pb-20 px-6 max-w-7xl mx-auto w-full">
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 dark:text-white mb-6">Terms of Service</h1>
        <p className="text-lg text-gray-600 dark:text-white/60">Please read our terms carefully.</p>
        <div className="mt-12 p-8 border border-gray-200 dark:border-white/10 rounded-2xl bg-white dark:bg-white/5">
           <p className="text-gray-500 dark:text-white/40">Terms document coming soon...</p>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
};
export default Terms;
