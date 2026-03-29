import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { RiMagicLine, RiUserLine, RiMailLine, RiLockLine, RiEyeLine, RiEyeOffLine, RiCheckLine } from 'react-icons/ri';
import { useDispatch, useSelector } from 'react-redux';
import { registerThunk } from '../../store/thunks/authThunks';
import { clearError } from '../../store/slices/authSlice';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import toast from 'react-hot-toast';

const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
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
    if (!formData.name || !formData.email || !formData.password) {
      return toast.error('Please fill in all fields');
    }
    dispatch(registerThunk(formData));
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-dark">
      {/* Left: Branding & Motion */}
      <div className="hidden lg:flex w-1/2 relative overflow-hidden bg-[#12141D] border-r border-white/5 items-center justify-center p-20">
        <div className="absolute top-0 left-0 w-full h-full bg-premium-gradient opacity-[0.03] -z-10" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent-blue/10 rounded-full blur-[130px] -z-10 translate-y-1/2 -translate-x-1/2" />
        
        <div className="max-w-md">
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-3xl mb-12"
          >
            <RiMagicLine className="text-accent-purple" />
          </motion.div>
          
          <motion.h2 
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-5xl font-extrabold mb-8 tracking-tight leading-tight"
          >
            Join the <span className="text-gradient">AI Revolution</span>
          </motion.h2>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="space-y-6"
          >
            {[
              "Generate high-quality content in seconds",
              "Access advanced GPT-4 powered models",
              "Unlimited history and credit options",
              "SEO-optimized output for better ranking"
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-4 text-white/70">
                <div className="w-6 h-6 rounded-full bg-accent-purple/20 flex items-center justify-center text-accent-purple text-sm">
                  <RiCheckLine />
                </div>
                <span>{text}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Right: Register Form */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-20 relative overflow-hidden">
        <div className="lg:hidden absolute bottom-0 left-0 w-64 h-64 bg-accent-blue/10 rounded-full blur-[100px] -z-10" />
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-sm"
        >
          <div className="lg:hidden flex items-center gap-3 mb-10">
            <RiMagicLine className="text-3xl text-accent-purple" />
            <span className="text-xl font-bold">AI Content</span>
          </div>

          <h1 className="text-3xl font-bold mb-2">Create Account</h1>
          <p className="text-white/50 mb-10">Start your journey into AI-assisted content creation.</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="relative group">
              <RiUserLine className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-accent-purple transition-colors z-10" />
              <Input 
                placeholder="Full Name"
                className="pl-12"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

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

            <div className="pt-2 text-xs text-white/40 leading-relaxed text-center px-4">
              By signing up, you agree to our <a href="#" className="underline">Terms of Service</a> and <a href="#" className="underline">Privacy Policy</a>.
            </div>

            <Button type="submit" className="w-full" size="lg" loading={loading}>
              Create Account
            </Button>

            <p className="text-center text-white/50 text-sm mt-6">
              Already have an account? {' '}
              <Link to="/login" className="text-accent-purple hover:underline font-semibold">
                Sign In
              </Link>
            </p>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Register;
