import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  RiHistoryLine, 
  RiSearchLine, 
  RiFilter3Line, 
  RiDeleteBin7Line,
  RiFileCopyLine,
  RiExternalLinkLine,
  RiMagicLine,
  RiTimeLine
} from 'react-icons/ri';
import { useDispatch, useSelector } from 'react-redux';
import { fetchHistoryThunk } from '../store/thunks/aiThunks';
import toast from 'react-hot-toast';

const History = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState('newest');
  const [expandedItems, setExpandedItems] = useState(new Set());
  const [deletedItems, setDeletedItems] = useState(new Set());
  
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { history, loading } = useSelector((state) => state.ai);

  useEffect(() => {
    dispatch(fetchHistoryThunk());
  }, [dispatch]);

  const toggleExpand = (id) => {
    setExpandedItems(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleDelete = (id) => {
    setDeletedItems(prev => new Set(prev).add(id));
    toast.success('Item removed from history');
  };

  const toggleSort = () => {
    setSortOrder(prev => prev === 'newest' ? 'oldest' : 'newest');
    toast.success(`Sorted by ${sortOrder === 'newest' ? 'Oldest first' : 'Newest first'}`, { id: 'sort' });
  };

  const filteredHistory = history
    .filter(item => !deletedItems.has(item._id || item.id))
    .filter(item => 
      item.prompt?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.text || item.result)?.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      const dateA = new Date(a.createdAt).getTime();
      const dateB = new Date(b.createdAt).getTime();
      return sortOrder === 'newest' ? dateB - dateA : dateA - dateB;
    });

  const copyText = (text) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard!');
  };

  return (
    <div className="relative min-h-[80vh] w-full max-w-7xl mx-auto space-y-12">
      {/* Background ambient glow setup for History */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-[#1488fc]/20 blur-[120px] rounded-full pointer-events-none opacity-50"></div>
      
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white mb-2">Generation <span className="bg-gradient-to-r from-[#1488fc] to-[#8fc1f2] bg-clip-text text-transparent">History</span></h1>
          <p className="text-gray-500 dark:text-[#8a8a8f] text-lg font-medium">Manage and revisit your AI-generated content</p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="relative w-full md:w-[360px] group">
             <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-b from-black/5 dark:from-white/[0.12] to-transparent pointer-events-none opacity-0 group-focus-within:opacity-100 transition-opacity" />
             <div className="relative flex items-center bg-white dark:bg-[#1e1e22] ring-1 ring-black/5 dark:ring-white/[0.08] shadow-[0_2px_20px_rgba(0,0,0,0.05)] dark:shadow-[0_2px_20px_rgba(0,0,0,0.4)] rounded-2xl overflow-hidden focus-within:ring-[#1488fc]/50 transition-all">
                <RiSearchLine className="absolute left-4 text-gray-400 dark:text-[#8a8a8f] group-focus-within:text-[#1488fc] transition-colors size-5 z-10" />
                <input 
                  type="text"
                  placeholder="Search your history..." 
                  className="w-full bg-transparent text-[15px] font-medium text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-[#5a5a5f] pl-12 pr-4 py-3.5 focus:outline-none"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
             </div>
          </div>
          
          <button 
             onClick={toggleSort}
             title={`Sort by ${sortOrder === 'newest' ? 'Oldest' : 'Newest'}`}
             className="relative group p-[1px] rounded-2xl transition-all"
          >
             <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-black/5 dark:from-white/[0.12] to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity" />
             <div className={`relative bg-white dark:bg-[#1e1e22] ring-1 ${sortOrder === 'oldest' ? 'ring-[#1488fc]/50 shadow-[0_0_15px_rgba(20,136,252,0.15)]' : 'ring-black/5 dark:ring-white/[0.08]'} group-hover:ring-black/10 dark:group-hover:ring-white/[0.15] p-3.5 rounded-2xl shadow-sm dark:shadow-[0_2px_15px_rgba(0,0,0,0.4)] transition-all flex items-center justify-center active:scale-95`}>
               <RiFilter3Line className={`${sortOrder === 'oldest' ? 'text-[#1488fc]' : 'text-gray-500 dark:text-[#8a8a8f]'} group-hover:text-gray-900 dark:group-hover:text-white size-[22px] transition-colors`} />
             </div>
          </button>
        </div>
      </div>

      <div className="relative z-10">
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div 
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {[1,2,3,4,5,6].map(i => (
                <div key={i} className="relative w-full group">
                   <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-b from-black/5 dark:from-white/[0.08] to-transparent pointer-events-none" />
                   <div className="relative h-[320px] bg-white dark:bg-[#1e1e22] ring-1 ring-black/5 dark:ring-white/[0.08] shadow-sm dark:shadow-[0_2px_20px_rgba(0,0,0,0.4)] rounded-2xl p-6 sm:p-7 flex flex-col">
                      <div className="flex items-center justify-between mb-6">
                         <div className="h-7 w-28 bg-gray-200 dark:bg-white/[0.04] rounded-lg animate-pulse" />
                         <div className="flex gap-2">
                           <div className="size-8 bg-gray-200 dark:bg-white/[0.04] rounded-lg animate-pulse" />
                           <div className="size-8 bg-gray-200 dark:bg-white/[0.04] rounded-lg animate-pulse" />
                         </div>
                      </div>
                      <div className="h-6 bg-gray-200 dark:bg-white/[0.04] w-3/4 rounded-md animate-pulse mb-6" />
                      <div className="space-y-3 flex-1">
                        <div className="h-4 bg-gray-200 dark:bg-white/[0.04] w-full rounded-md animate-pulse" />
                        <div className="h-4 bg-gray-200 dark:bg-white/[0.04] w-full rounded-md animate-pulse" />
                        <div className="h-4 bg-gray-200 dark:bg-white/[0.04] w-5/6 rounded-md animate-pulse" />
                      </div>
                      <div className="mt-6 pt-5 border-t border-gray-100 dark:border-white/[0.04] flex items-center justify-between">
                         <div className="h-5 w-24 bg-gray-200 dark:bg-white/[0.04] rounded-full animate-pulse" />
                         <div className="h-4 w-20 bg-gray-200 dark:bg-white/[0.04] rounded-md animate-pulse" />
                      </div>
                   </div>
                </div>
              ))}
            </motion.div>
          ) : filteredHistory.length > 0 ? (
            <motion.div 
              key="content"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 align-items-stretch"
            >
              {filteredHistory.map((item, i) => {
                const itemId = item._id || i;
                const isExpanded = expandedItems.has(itemId);
                return (
                <motion.div
                  key={itemId}
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ delay: i * 0.05, type: "spring", stiffness: 300, damping: 25 }}
                  className="relative w-full group h-full cursor-pointer"
                  onClick={() => toggleExpand(itemId)}
                >
                  {/* Subtle hover gradient frame */}
                  <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-b from-black/5 dark:from-white/[0.12] to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-all duration-300" />
                  
                  <div className="relative h-full flex flex-col bg-white dark:bg-[#1e1e22] hover:bg-gray-50 dark:hover:bg-[#252529] ring-1 ring-black/5 dark:ring-white/[0.08] group-hover:ring-black/10 dark:group-hover:ring-white/[0.15] shadow-sm dark:shadow-[0_2px_20px_rgba(0,0,0,0.4)] dark:hover:shadow-[0_8px_30px_rgba(0,0,0,0.6)] p-6 sm:p-7 rounded-2xl transition-all duration-300 z-20">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#1488fc]/0 to-transparent group-hover:via-[#1488fc]/50 transition-all duration-500 rounded-t-2xl" />
                    
                    <div className="flex items-center justify-between mb-5">
                      <div className="flex items-center gap-2 text-[11px] font-semibold tracking-wider text-gray-500 dark:text-[#8a8a8f] uppercase bg-gray-100 dark:bg-white/[0.04] px-3 py-1.5 rounded-lg ring-1 ring-black/5 dark:ring-white/[0.05]">
                        <RiTimeLine className="size-3.5" />
                        {new Date(item.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                      </div>
                      <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <button 
                          onClick={(e) => { e.stopPropagation(); copyText(item.text || item.result); }}
                          className="p-2 text-gray-400 dark:text-[#8a8a8f] hover:text-[#1488fc] bg-white dark:bg-white/[0.02] hover:bg-[#1488fc]/10 ring-1 ring-inset ring-black/5 dark:ring-white/[0.05] hover:ring-[#1488fc]/20 rounded-xl transition-all active:scale-95"
                          title="Copy Content"
                        >
                          <RiFileCopyLine className="size-[18px]" />
                        </button>
                        <button 
                          onClick={(e) => { e.stopPropagation(); handleDelete(itemId); }}
                          className="p-2 text-gray-400 dark:text-[#8a8a8f] hover:text-[#ff5a5a] bg-white dark:bg-white/[0.02] hover:bg-[#ff5a5a]/10 ring-1 ring-inset ring-black/5 dark:ring-white/[0.05] hover:ring-[#ff5a5a]/20 rounded-xl transition-all active:scale-95"
                          title="Delete Item"
                        >
                          <RiDeleteBin7Line className="size-[18px]" />
                        </button>
                      </div>
                    </div>
                    
                    <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-3 line-clamp-2 leading-snug group-hover:text-[#1488fc] dark:group-hover:text-[#4da5fc] transition-colors duration-300">
                      {item.prompt}
                    </h3>
                    
                    <p className={`text-[14px] text-gray-600 dark:text-[#8a8a8f] flex-1 mb-6 leading-relaxed group-hover:text-gray-900 dark:group-hover:text-[#a0a0a5] transition-all duration-300 overflow-hidden ${isExpanded ? 'line-clamp-none h-auto' : 'line-clamp-4'}`}>
                      {item.text || item.result}
                    </p>

                    <div className="pt-5 border-t border-gray-100 dark:border-white/[0.08] flex items-center justify-between mt-auto">
                       <div className="flex items-center gap-1.5 text-[11px] font-bold tracking-wide text-[#1488fc] uppercase bg-[#1488fc]/10 px-2.5 py-1 rounded-full ring-1 ring-[#1488fc]/20">
                         <RiMagicLine size={13} />
                         <span>Completed</span>
                       </div>
                       <button 
                         onClick={(e) => { e.stopPropagation(); toggleExpand(itemId); }}
                         className="flex items-center gap-1.5 text-[12px] font-semibold tracking-wide text-gray-500 dark:text-[#6a6a6f] hover:text-gray-900 dark:hover:text-white transition-colors duration-200"
                       >
                          {isExpanded ? 'SHOW LESS' : 'VIEW DETAILS'} <RiExternalLinkLine className={`size-4 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
                       </button>
                    </div>
                  </div>
                </motion.div>
              );
              })}
            </motion.div>
          ) : (
            <motion.div 
              key="empty"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center text-center py-20 px-4 relative w-full"
            >
              <div className="absolute -inset-[1px] rounded-3xl bg-gradient-to-b from-black/5 dark:from-white/[0.05] to-transparent pointer-events-none max-w-2xl mx-auto" />
              <div className="bg-white dark:bg-[#1e1e22] ring-1 ring-black/5 dark:ring-white/[0.05] rounded-3xl p-12 max-w-2xl w-full shadow-lg dark:shadow-[0_8px_30px_rgba(0,0,0,0.4)] relative z-20">
                <div className="size-24 bg-gradient-to-tr from-[#1488fc]/10 dark:from-[#1488fc]/20 to-transparent rounded-full flex items-center justify-center mx-auto mb-8 ring-1 ring-[#1488fc]/30 shadow-[0_0_30px_rgba(20,136,252,0.1)] dark:shadow-[0_0_30px_rgba(20,136,252,0.2)]">
                  <RiHistoryLine className="text-5xl text-[#1488fc]" />
                </div>
                <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-3 tracking-tight">No history yet</h3>
                <p className="text-gray-500 dark:text-[#8a8a8f] max-w-md mx-auto text-base leading-relaxed">
                  Your generated AI copy, articles, and content will automatically appear here once you start using the generative tools.
                </p>
                <div className="mt-10">
                  <button 
                     onClick={() => navigate('/generator')}
                     className="bg-[#1488fc] hover:bg-[#1a94ff] text-white font-medium px-8 py-3.5 rounded-xl shadow-[0_4px_14px_rgba(20,136,252,0.4)] hover:shadow-[0_6px_20px_rgba(20,136,252,0.6)] transition-all active:scale-95 flex items-center gap-2 mx-auto"
                  >
                     <RiMagicLine className="size-5" /> Let's create something
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default History;
