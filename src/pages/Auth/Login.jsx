import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { RiMagicLine, RiMailLine, RiLockLine, RiEyeLine, RiEyeOffLine, RiArrowRightLine } from 'react-icons/ri';
import { useDispatch, useSelector } from 'react-redux';
import { loginThunk } from '../../store/thunks/authThunks';
import { clearError } from '../../store/slices/authSlice';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import toast from 'react-hot-toast';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, token } = useSelector((state) => state.auth);

  useEffect(() => {
    if (token) navigate('/dashboard');
    return () => dispatch(clearError());
  }, [token, navigate, dispatch]);

  useEffect(() => {
    if (error) toast.error(error);
  }, [error]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      return toast.error('Please fill in all fields');
    }
    dispatch(loginThunk(formData));
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-dark">
      {/* Left: Branding & Motion */}
      <div className="hidden lg:flex w-1/2 relative overflow-hidden bg-[#12141D] border-r border-white/5 items-center justify-center p-20">
        <div className="absolute top-0 left-0 w-full h-full bg-premium-gradient opacity-[0.03] -z-10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent-purple/10 rounded-full blur-[120px] -z-10" />
        
        <div className="max-w-md text-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, type: 'spring' }}
            className="w-20 h-20 rounded-2xl bg-premium-gradient flex items-center justify-center text-5xl mx-auto mb-8 shadow-2xl shadow-accent-purple/20"
          >
            <RiMagicLine />
          </motion.div>
          <motion.h2 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-4xl font-bold mb-6"
          >
            Welcome back to the <span className="text-gradient">Future</span>
          </motion.h2>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-white/50 text-lg leading-relaxed"
          >
            Access your AI content generator and continue creating amazing content at the speed of thought.
          </motion.p>
        </div>
      </div>

      {/* Right: Login Form */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-20 relative overflow-hidden">
        {/* Mobile Background Elements */}
        <div className="lg:hidden absolute top-0 right-0 w-64 h-64 bg-accent-purple/10 rounded-full blur-[100px] -z-10" />
        
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          <div className="lg:hidden flex items-center gap-3 mb-10">
            <RiMagicLine className="text-3xl text-accent-purple" />
            <span className="text-xl font-bold">AI Content</span>
          </div>

          <h1 className="text-3xl font-bold mb-2">Log In</h1>
          <p className="text-white/50 mb-10">Enter your credentials to access your account.</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <div className="relative group">
                <RiMailLine className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-accent-purple transition-colors z-10" />
                <Input 
                  type="email"
                  placeholder="Email Address"
                  className="pl-12"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>

              <div className="relative group">
                <RiLockLine className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-accent-purple transition-colors z-10" />
                <Input 
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  className="pl-12 pr-12"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white transition-colors z-10"
                >
                  {showPassword ? <RiEyeOffLine /> : <RiEyeLine />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer group">
                <div className="w-4 h-4 rounded border border-white/20 bg-white/5 group-hover:border-accent-purple transition-colors" />
                <span className="text-white/50 group-hover:text-white transition-colors">Remember me</span>
              </label>
              <a href="#" className="text-accent-purple hover:underline">Forgot password?</a>
            </div>

            <Button type="submit" className="w-full" size="lg" loading={loading}>
              Sign In <RiArrowRightLine />
            </Button>

            <p className="text-center text-white/50 text-sm">
              Don't have an account? {' '}
              <Link to="/register" className="text-accent-purple hover:underline font-semibold">
                Sign Up
              </Link>
            </p>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
