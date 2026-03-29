import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  RiFlashlightLine,
  RiHistoryLine,
  RiPieChartLine,
  RiTimerLine,
  RiArrowRightUpLine,
  RiDatabase2Line,
  RiSpeedUpLine,
  RiSparkling2Line,
  RiArticleLine,
  RiCodeBoxLine,
  RiMailSendLine,
  RiMegaphoneLine
} from 'react-icons/ri';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Card from '../components/ui/Card';
import {
  ContainerScroll,
  ContainerSticky,
  ContainerAnimated,
  ContainerInset,
  HeroVideo,
  HeroButton
} from '@/components/ui/animated-video-on-scroll';

const StatCard = ({ stat, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="h-[100px] w-full"
      style={{ perspective: "1000px" }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        animate={{ rotateX: isHovered ? 180 : 0 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
        style={{ transformStyle: "preserve-3d", width: "100%", height: "100%" }}
        className="relative rounded-2xl cursor-pointer pointer-events-auto"
      >
        {/* Front Side: Label and Icon */}
        <div
          style={{ backfaceVisibility: "hidden" }}
          className="absolute inset-0 bg-gray-50/50 dark:bg-white/5 border border-gray-200/50 dark:border-white/10 backdrop-blur-xl rounded-2xl p-5 flex items-center gap-4 transition-all duration-300 hover:bg-gray-100/50 dark:hover:bg-white/10 group shadow-lg dark:shadow-xl"
        >
          <div className={`w-12 h-12 rounded-xl bg-white dark:bg-white/5 flex items-center justify-center text-2xl ${stat.color} shadow-sm dark:shadow-inner transition-transform duration-500 group-hover:scale-110`}>
            <stat.icon />
          </div>
          <div className="flex flex-col">
            <p className="text-lg font-bold text-gray-700 dark:text-white/80 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">{stat.label}</p>
          </div>
        </div>

        {/* Back Side: Value */}
        <div
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateX(180deg)",
          }}
          className="absolute inset-0 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-accent-purple/20 dark:to-accent-blue/10 border border-purple-100 dark:border-white/20 backdrop-blur-2xl rounded-2xl p-5 flex flex-col items-center justify-center text-center shadow-[0_0_40px_-12px_rgba(139,92,246,0.1)] dark:shadow-[0_0_40px_-12px_rgba(139,92,246,0.3)]"
        >
          <span className="text-[12px] text-gray-500 dark:text-white font-medium uppercase tracking-[0.2em] mb-1">{stat.label}</span>
          <p className="text-2xl font-medium text-gray-900 dark:text-white/70 tracking-tight">
            {stat.value}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#161B27]/80 backdrop-blur-xl border border-white/10 p-4 rounded-2xl shadow-2xl">
        <p className="text-[10px] uppercase tracking-[0.2em] text-white/40 mb-2 font-bold">{label}</p>
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-accent-purple shadow-[0_0_8px_rgba(139,92,246,0.6)]" />
          <p className="text-lg font-bold text-white leading-none">
            {payload[0].value} <span className="text-xs font-medium text-white/40 ml-1">Credits Used</span>
          </p>
        </div>
      </div>
    );
  }
  return null;
};

const MeshGradient = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
    <motion.div 
      animate={{ 
        scale: [1, 1.2, 1],
        x: [0, 50, 0],
        y: [0, 30, 0],
      }}
      transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-accent-purple/30 blur-[120px] rounded-full" 
    />
    <motion.div 
      animate={{ 
        scale: [1, 1.3, 1],
        x: [0, -40, 0],
        y: [0, -20, 0],
      }}
      transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent-blue/20 blur-[100px] rounded-full" 
    />
  </div>
);

const SegmentedControl = ({ options, active, onChange }) => (
  <div className="flex p-1 bg-white/5 border border-white/10 rounded-xl backdrop-blur-md">
    {options.map((option) => (
      <button
        key={option}
        onClick={() => onChange(option)}
        className={`px-4 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all duration-300 ${
          active === option 
            ? 'bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.3)] scale-100' 
            : 'text-white/40 hover:text-white/70'
        }`}
      >
        {option}
      </button>
    ))}
  </div>
);

const InsightFlipCard = ({ label, value, trend, icon: Icon, color, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="h-[120px] w-full"
      style={{ perspective: "1000px" }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        animate={{ rotateY: isHovered ? 180 : 0 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
        style={{ transformStyle: "preserve-3d", width: "100%", height: "100%" }}
        className="relative cursor-pointer"
      >
        {/* Front: Icon and Label */}
        <div
          style={{ backfaceVisibility: "hidden" }}
          className="absolute inset-0 bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-5 flex flex-col justify-center items-center gap-3 transition-all duration-300 hover:bg-white/10 shadow-lg"
        >
          <div className={`w-12 h-12 rounded-2xl bg-${color}/10 flex items-center justify-center text-${color} shadow-[inset_0_0_15px_rgba(255,255,255,0.05)]`}>
            <Icon size={24} />
          </div>
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 text-center">{label}</p>
        </div>

        {/* Back: Value and Trend */}
        <div
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
          className="absolute inset-0 bg-gradient-to-br from-[#161B27] to-[#0B0F19] border border-white/10 backdrop-blur-2xl rounded-3xl p-5 flex flex-col justify-center items-center text-center overflow-hidden shadow-2xl"
        >
          <div className={`absolute top-0 right-0 w-20 h-20 bg-${color}/20 blur-3xl rounded-full -mr-10 -mt-10 animate-pulse`} />
          <p className="text-3xl font-black text-white tracking-tighter mb-1 relative z-10 leading-none">{value}</p>
          <span className={`text-[10px] font-black px-2 py-1 rounded-full relative z-10 ${trend > 0 ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
            {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
};

const EfficiencyCard = ({ value }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="h-[200px] w-full mt-2"
      style={{ perspective: "1500px" }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        animate={{ rotateX: isHovered ? 180 : 0 }}
        transition={{ duration: 0.8, type: "spring", stiffness: 200, damping: 25 }}
        style={{ transformStyle: "preserve-3d", width: "100%", height: "100%" }}
        className="relative cursor-pointer"
      >
        {/* Front */}
        <div
          style={{ backfaceVisibility: "hidden" }}
          className="absolute inset-0 bg-[#0B0F19]/60 border border-white/5 rounded-[3rem] p-8 flex flex-col items-center justify-center text-center overflow-hidden transition-all hover:bg-white/5 shadow-inner"
        >
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-accent-purple/5 blur-[50px] rounded-full" />
          <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-6 relative group">
            <div className="absolute inset-0 bg-accent-purple/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
            <RiFlashlightLine size={32} className="text-white/40 group-hover:text-white transition-colors relative z-10" />
          </div>
          <h4 className="text-xs font-black text-white/30 uppercase tracking-[0.4em]">Efficiency Index</h4>
        </div>

        {/* Back */}
        <div
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateX(180deg)",
          }}
          className="absolute inset-0 bg-gradient-to-br from-accent-purple/30 via-[#161B27] to-accent-blue/10 border border-white/20 backdrop-blur-3xl rounded-[3rem] p-8 flex flex-col items-center justify-center text-center shadow-[0_0_50px_rgba(139,92,246,0.15)]"
        >
          <p className="text-[10px] font-black text-white/40 mb-2 uppercase tracking-[0.5em]">Live Rating</p>
          <p className="text-7xl font-black text-white tracking-widest leading-none drop-shadow-[0_0_25px_rgba(255,255,255,0.4)] italic">{value}</p>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Dashboard = () => {
  const { user } = useSelector((state) => state.auth);
  const { history } = useSelector((state) => state.ai);
  const navigate = useNavigate();

  const [time, setTime] = useState(new Date());
  const [range, setRange] = useState('7D');

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const getGreeting = () => {
    const hour = time.getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 17) return "Good Afternoon";
    return "Good Evening";
  };

  const formattedDate = time.toLocaleDateString(undefined, {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });

  const formattedTime = time.toLocaleTimeString(undefined, {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  });

  const stats = [
    { label: 'Total Credits', value: user?.credits || 0, icon: RiFlashlightLine, color: 'text-accent-purple' },
    { label: 'Generations', value: history?.length || 0, icon: RiHistoryLine, color: 'text-accent-blue' },
    { label: 'Plan Status', value: user?.plan || 'Free', icon: RiPieChartLine, color: 'text-green-400' },
    { label: 'Avg Speed', value: '1.2s', icon: RiTimerLine, color: 'text-yellow-400' },
  ];

  // Dummy chart data
  const data = [
    { name: 'Mon', usage: 12 },
    { name: 'Tue', usage: 19 },
    { name: 'Wed', usage: 15 },
    { name: 'Thu', usage: 22 },
    { name: 'Fri', usage: 30 },
    { name: 'Sat', usage: 25 },
    { name: 'Sun', usage: 40 },
  ];

  return (
    <div className="space-y-12">
      {/* Scroll-Animated Hero Section */}
      <section className="-mt-12 -mx-6 md:-mx-10 lg:-mx-14 border-b border-gray-100 dark:border-white/5 relative bg-gray-50 dark:bg-dark transition-colors duration-500">
        {/* Decorative Background Elements */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-accent-purple/5 dark:bg-accent-purple/10 blur-[120px] rounded-full" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent-blue/5 blur-[100px] rounded-full" />
        </div>

        <ContainerScroll className="h-[250vh]">
          <ContainerSticky
            className="flex flex-col items-center justify-center px-6 py-20 text-gray-900 dark:text-slate-50 overflow-hidden bg-[radial-gradient(125%_125%_at_50%_0%,_#f8fafc_0%,_#e2e8f0_30%,_#f8fafc_100%)] dark:bg-[radial-gradient(125%_125%_at_50%_0%,_#0B0F19_0%,_#161B27_30%,_#0B0F19_100%)] transition-colors duration-500"
          >
            {/* Header: Greeting and Date/Time */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="absolute top-8 left-8 md:top-12 md:left-12 z-50 flex flex-col items-start"
            >
              <h2 className="text-gray-900 dark:text-white text-lg md:text-xl font-medium tracking-tight">
                {getGreeting()}, <br /><span className="text-emerald-600 dark:text-green-400">{user?.name?.split(' ')[0] || 'Explorer'}</span>
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="absolute top-8 right-8 md:top-12 md:right-12 z-50 flex flex-col items-end text-right"
            >
              <span className="text-gray-500 dark:text-white text-[12px] font-bold uppercase tracking-[0.2em] mb-1">{formattedDate}</span>
              <h2 className="text-gray-900 dark:text-white text-md md:text-lg font-bold tabular-nums">
                {formattedTime}
              </h2>
            </motion.div>

            <ContainerAnimated className="space-y-8 text-center z-20">
              <div className="space-y-2">
                <h1 className="text-7xl md:text-9xl font-black tracking-tight leading-[0.9] text-gray-900 dark:text-white">
                  Write Less. <br />
                  <span className="bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 dark:from-accent-purple dark:via-accent-blue dark:to-accent-indigo bg-clip-text text-transparent italic px-2">
                    Create More.
                  </span>
                </h1>
              </div>

              <p className="mx-auto max-w-[45ch] text-lg md:text-xl text-gray-600 dark:text-white font-medium leading-relaxed">
                Generate high-quality content in seconds with AI from captions to blogs, all tailored to your needs.
              </p>
            </ContainerAnimated>

            <ContainerInset className="max-h-[550px] w-full max-w-6xl py-12 z-10">
              <div className="relative group">
                {/* Video Container Glow */}
                <div className="absolute -inset-1 bg-gradient-to-r from-accent-purple to-accent-blue rounded-[2.5rem] blur opacity-20 group-hover:opacity-40 transition duration-1000" />
                <HeroVideo
                  src="https://www.pexels.com/download/video/8566672/"
                  className="rounded-[3rem] border border-white/10 shadow-3xl relative"
                />
              </div>
            </ContainerInset>

            <ContainerAnimated
              transition={{ delay: 0.4 }}
              outputRange={[-120, 0]}
              inputRange={[0, 0.7]}
              className="mx-auto mt-12 w-fit z-20"
            >
              <div className="flex flex-col sm:flex-row gap-6">
                <HeroButton
                  onClick={() => navigate('/dashboard/generate')}
                  className="bg-white text-black hover:bg-white/90 border-none px-10 py-5 text-lg font-medium shadow-[0_0_40px_rgba(255,255,255,0.2)] cursor-pointer"
                >
                  Generate Content
                </HeroButton>
                <HeroButton
                  onClick={() => navigate('/dashboard/history')}
                  className="bg-white text-black hover:bg-white/90 border-none px-10 py-5 text-lg font-medium shadow-[0_0_40px_rgba(255,255,255,0.2)] cursor-pointer"
                >
                  View History
                </HeroButton>
              </div>
            </ContainerAnimated>
          </ContainerSticky>
        </ContainerScroll>
      </section>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <StatCard key={i} stat={stat} index={i} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart - Premium Vibrant Professional Style */}
        <Card className="lg:col-span-2 bg-white dark:bg-[#090A0F] border border-gray-100 dark:border-white/10 p-8 rounded-[2rem] flex flex-col relative overflow-hidden group hover:border-gray-200 dark:hover:border-white/20 transition-all duration-700 shadow-xl dark:shadow-[0_0_40px_rgba(0,0,0,0.5)]">
          {/* Vibrant ambient glow */}
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple-100/50 dark:bg-accent-purple/20 rounded-full blur-[100px] pointer-events-none group-hover:bg-purple-200/50 dark:group-hover:bg-accent-purple/30 transition-colors duration-1000" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-100/30 dark:bg-accent-blue/10 rounded-full blur-[100px] pointer-events-none group-hover:bg-blue-200/40 dark:group-hover:bg-accent-blue/20 transition-colors duration-1000" />
          
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-accent-purple/50 to-transparent opacity-50" />
          
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 mb-8 mt-2 relative z-10">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-xl bg-purple-50 dark:bg-accent-purple/10 border border-purple-100 dark:border-accent-purple/20">
                  <RiPieChartLine className="text-accent-purple" />
                </div>
                <p className="text-sm font-semibold text-gray-500 dark:text-white/50 uppercase tracking-widest">Generation Volume</p>
              </div>
              <div className="flex items-baseline gap-3 mt-2">
                <h3 className="text-5xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-gray-800 to-gray-600 dark:from-white dark:via-white dark:to-white/60 drop-shadow-sm dark:drop-shadow-lg">
                  2.4M
                </h3>
                <span className="text-sm font-bold text-gray-400 dark:text-white/40">Tokens</span>
                <span className="text-xs font-black text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-400/10 border border-emerald-100 dark:border-emerald-400/20 px-2.5 py-1 rounded-full ml-2 shadow-sm dark:shadow-[0_0_15px_rgba(52,211,153,0.2)]">+14.2%</span>
              </div>
            </div>
            <div className="flex bg-gray-50 dark:bg-[#12141D] rounded-xl p-1.5 border border-gray-200 dark:border-white/5 shadow-inner">
              {['24h', '7d', '30d'].map(t => (
                <button key={t} className={`px-5 py-1.5 text-xs font-bold rounded-lg transition-all ${t === '7d' ? 'bg-white dark:bg-gradient-to-br dark:from-white/10 dark:to-white/5 text-gray-900 dark:text-white shadow-md dark:shadow-lg border border-gray-100 dark:border-white/10' : 'text-gray-400 dark:text-white/40 hover:text-gray-700 dark:hover:text-white/80'}`}>{t}</button>
              ))}
            </div>
          </div>

          <div className="flex-1 min-h-[300px] w-full mt-4 relative z-10">
             <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorUsageVibrant" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8B5CF6" stopOpacity={0.4} />
                    <stop offset="50%" stopColor="#3B82F6" stopOpacity={0.1} />
                    <stop offset="100%" stopColor="#090A0F" stopOpacity={0} />
                  </linearGradient>
                  <filter id="glowLine" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="5" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" vertical={false} />
                <XAxis dataKey="name" stroke="#ffffff20" fontSize={11} tickLine={false} axisLine={false} tick={{ fill: '#ffffff50', fontWeight: 600 }} dy={15} />
                <YAxis stroke="#ffffff20" fontSize={11} tickLine={false} axisLine={false} tick={{ fill: '#ffffff50', fontWeight: 600 }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(9, 10, 15, 0.9)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', color: '#fff', boxShadow: '0 20px 40px -10px rgba(0,0,0,0.7)' }}
                  itemStyle={{ color: '#fff', fontSize: '14px', fontWeight: 700 }}
                  labelStyle={{ color: 'rgba(255,255,255,0.5)', fontSize: '11px', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 800 }}
                  cursor={{ stroke: 'rgba(139,92,246,0.3)', strokeWidth: 2, strokeDasharray: '4 4' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="usage" 
                  stroke="#8B5CF6" 
                  strokeWidth={4} 
                  fillOpacity={1}
                  fill="url(#colorUsageVibrant)" 
                  activeDot={{ r: 6, fill: '#090A0F', stroke: '#8B5CF6', strokeWidth: 3, filter: 'url(#glowLine)' }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Sidebar Cards */}
        <div className="lg:col-span-1 flex flex-col gap-6">
          {/* Active Model Overview */}
          <Card className="flex-1 bg-gradient-to-br from-white to-gray-50 dark:from-[#12141D] dark:to-[#090A0F] border border-gray-100 dark:border-white/10 p-8 rounded-[2rem] relative overflow-hidden group hover:border-gray-200 dark:hover:border-white/20 transition-all duration-500 shadow-xl dark:shadow-2xl flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-48 h-48 bg-blue-50 dark:bg-accent-blue/15 rounded-full blur-[60px] group-hover:bg-blue-100 dark:group-hover:bg-accent-blue/25 transition-all duration-700 pointer-events-none" />
            <div className="relative z-10">
              <p className="text-[10px] font-medium text-gray-400 dark:text-white/40 uppercase tracking-[0.3em] mb-2">Primary Neural Engine</p>
              <h4 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight leading-tight mb-3 drop-shadow-sm dark:drop-shadow-md">GPT-4 Turbo</h4>
              <p className="text-[13px] text-gray-500 dark:text-white/50 leading-relaxed font-medium mt-1">Handling 84% of your total workload with an average generation latency of <span className="text-gray-900 dark:text-white/80 font-bold">0.8s</span>.</p>
            </div>
            <div className="mt-8 relative z-10">
              <div className="flex items-center justify-between text-[10px] font-medium text-gray-500 dark:text-white/40 uppercase tracking-[0.2em] mb-3">
                <span>System Health</span>
                <span className="text-blue-600 dark:text-accent-blue drop-shadow-none dark:drop-shadow-[0_0_8px_rgba(59,130,246,0.6)]">99.8%</span>
              </div>
              <div className="h-2 w-full bg-gray-100 dark:bg-[#090A0F] rounded-full overflow-hidden border border-gray-200 dark:border-white/5 shadow-inner">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '99.8%' }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-blue-500 to-purple-500 dark:from-accent-blue dark:to-accent-purple rounded-full shadow-sm dark:shadow-[0_0_15px_rgba(59,130,246,0.6)]" 
                />
              </div>
            </div>
          </Card>

           {/* Generative Focus Mini Chart */}
           <Card className="flex-1 bg-gradient-to-br from-white to-gray-50 dark:from-[#12141D] dark:to-[#090A0F] border border-gray-100 dark:border-white/10 p-8 rounded-[2rem] relative overflow-hidden group hover:border-gray-200 dark:hover:border-white/20 transition-all duration-500 shadow-xl dark:shadow-2xl flex flex-col justify-between">
            <div className="relative z-10">
              <p className="text-[10px] font-medium text-gray-400 dark:text-white/40 uppercase tracking-[0.3em] mb-6 flex items-center gap-2">
                Format Distribution
              </p>
              <div className="space-y-6">
                {[
                  { label: "Blog Posts", value: "65%", bg: "bg-purple-500 dark:bg-accent-purple", text: "text-gray-900 dark:text-white drop-shadow-none dark:drop-shadow-sm" },
                  { label: "Ad Copy", value: "25%", bg: "bg-blue-500 dark:bg-accent-blue", text: "text-gray-700 dark:text-white/80" },
                  { label: "Emails", value: "10%", bg: "bg-gray-300 dark:bg-white/40", text: "text-gray-500 dark:text-white/50" }
                ].map((item, i) => (
                  <div key={i} className="flex flex-col gap-2 relative group/item cursor-default">
                    <div className="flex justify-between items-center">
                      <span className={`text-sm font-bold transition-colors ${item.text}`}>{item.label}</span>
                      <span className={`text-[11px] font-black font-mono ${item.text}`}>{item.value}</span>
                    </div>
                    <div className="h-1.5 w-full bg-gray-100 dark:bg-[#090A0F] rounded-full overflow-hidden border border-gray-200 dark:border-white/5 shadow-inner">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: item.value }}
                        transition={{ duration: 1, delay: i * 0.15, ease: "easeOut" }}
                        className={`h-full ${item.bg} rounded-full`} 
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8">
        {/* Core Features / Toolkit */}
        <Card className="relative overflow-hidden group/activity border-gray-200 dark:border-white/5 hover:border-gray-300 dark:hover:border-white/10 transition-all duration-700 bg-white/80 dark:bg-dark/20 backdrop-blur-2xl rounded-[3rem] p-10 shadow-xl dark:shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-purple-100/50 dark:bg-accent-purple/5 blur-[100px] pointer-events-none rounded-full" />
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 relative z-10">
            <div>
              <h3 className="text-3xl font-semibold tracking-tighter text-gray-900 dark:text-white mb-2 flex items-center gap-3">
                Intelligence Toolkit
              </h3>
              <p className="text-[10px] text-gray-500 dark:text-white/60 font-medium uppercase tracking-[0.4em]">Premium Generation Features</p>
            </div>
            <button 
              onClick={() => navigate('/dashboard/generate')}
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-purple-500 to-blue-500 dark:from-accent-purple dark:to-accent-blue border-none text-xs font-medium uppercase tracking-widest text-white shadow-md hover:shadow-lg dark:hover:shadow-[0_0_30px_rgba(139,92,246,0.5)] transition-all transform hover:-translate-y-1 group/btn flex items-center gap-3 cursor-pointer"
            >
              Access Engine <RiArrowRightUpLine className="text-lg group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
            {[
              {
                title: "Smart Article Writer",
                description: "Generate SEO-optimized long-form content in seconds.",
                icon: RiArticleLine,
                color: "text-purple-400",
                bg: "from-purple-500/10 to-purple-500/5",
                border: "group-hover:border-purple-500/50",
                shadow: "group-hover:shadow-[0_0_30px_rgba(168,85,247,0.2)]"
              },
              {
                title: "Code Assistant",
                description: "Write, refactor, and debug complex code effortlessly.",
                icon: RiCodeBoxLine,
                color: "text-blue-400",
                bg: "from-blue-500/10 to-blue-500/5",
                border: "group-hover:border-blue-500/50",
                shadow: "group-hover:shadow-[0_0_30px_rgba(59,130,246,0.2)]"
              },
              {
                title: "Email Outreach",
                description: "Craft highly converting personalized email sequences.",
                icon: RiMailSendLine,
                color: "text-emerald-400",
                bg: "from-emerald-500/10 to-emerald-500/5",
                border: "group-hover:border-emerald-500/50",
                shadow: "group-hover:shadow-[0_0_30px_rgba(16,185,129,0.2)]"
              },
              {
                title: "Ad Copywriting",
                description: "Generate persuasive ad copy for multiple platforms.",
                icon: RiMegaphoneLine,
                color: "text-pink-400",
                bg: "from-pink-500/10 to-pink-500/5",
                border: "group-hover:border-pink-500/50",
                shadow: "group-hover:shadow-[0_0_30px_rgba(236,72,153,0.2)]"
              }
            ].map((feature, i) => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }}
                key={i} 
                onClick={() => navigate('/dashboard/generate')}
                className={`relative flex flex-col p-8 rounded-[2rem] bg-white/60 dark:bg-[#090A0F]/50 border border-gray-100 dark:border-white/5 ${feature.border} ${feature.shadow} transition-all duration-500 group cursor-pointer overflow-hidden backdrop-blur-xl h-full shadow-sm hover:shadow-md dark:shadow-none`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                <div className={`w-14 h-14 rounded-2xl bg-gray-50 dark:bg-[#12141D] border border-gray-200 dark:border-white/5 flex items-center justify-center ${feature.color} mb-6 group-hover:scale-110 group-hover:-rotate-6 transition-all duration-500 relative z-10 shadow-lg`}>
                  <feature.icon className="text-3xl" />
                </div>
                <div className="relative z-10 mt-auto flex-1 flex flex-col">
                  <h4 className="text-xl font-black text-gray-900 dark:text-white/90 group-hover:text-black dark:group-hover:text-white transition-colors mb-3 tracking-tight">
                    {feature.title}
                  </h4>
                  <p className="text-sm font-medium text-gray-500 dark:text-white/40 leading-relaxed group-hover:text-gray-700 dark:group-hover:text-white/70 transition-colors">
                    {feature.description}
                  </p>
                </div>
                <div className="absolute bottom-8 right-8 w-10 h-10 rounded-full bg-gray-200/50 dark:bg-white/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 backdrop-blur-md border border-gray-300 dark:border-white/10 z-20">
                  <RiArrowRightUpLine className="text-gray-900 dark:text-white" />
                </div>
              </motion.div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
