import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import {
  RiMailSendLine, RiMapPinLine, RiPhoneLine,
  RiChatSmile3Line, RiCheckLine, RiLoader4Line,
  RiArrowRightLine, RiTwitterXLine, RiLinkedinBoxLine, RiGithubLine,
} from 'react-icons/ri';

import PublicNavbar from '../../components/layout/PublicNavbar';
import PublicFooter from '../../components/layout/PublicFooter';
import { submitContactThunk } from '../../store/thunks/contactThunks';
import { resetContact } from '../../store/slices/contactSlice';

/* ─── Shared input style ──────────────────────────────────── */
const inputClass =
  'w-full px-5 py-4 bg-gray-50 dark:bg-[#0B0F19] border border-gray-200 dark:border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-accent-purple focus:border-transparent text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-white/30 transition-all text-base';

/* ─── Contact info items ──────────────────────────────────── */
const contactItems = [
  {
    icon: RiChatSmile3Line,
    label: 'Chat to sales',
    desc: 'Talk to our friendly team.',
    value: 'sales@aisaastype.com',
    href: 'mailto:sales@aisaastype.com',
    iconColor: 'text-accent-blue',
    hoverBg: 'group-hover:bg-accent-blue',
  },
  {
    icon: RiMailSendLine,
    label: 'Chat to support',
    desc: "We're here to help anytime.",
    value: 'support@aisaastype.com',
    href: 'mailto:support@aisaastype.com',
    iconColor: 'text-accent-purple',
    hoverBg: 'group-hover:bg-accent-purple',
  },
  {
    icon: RiPhoneLine,
    label: 'Call us',
    desc: 'Mon – Fri, 9 am to 5 pm PST.',
    value: '+1 (800) 555-0199',
    href: 'tel:+18005550199',
    iconColor: 'text-green-400',
    hoverBg: 'group-hover:bg-green-400',
  },
  {
    icon: RiMapPinLine,
    label: 'Visit us',
    desc: 'Come say hello at our HQ.',
    value: '100 Innovation Dr, San Francisco',
    href: '#',
    iconColor: 'text-orange-400',
    hoverBg: 'group-hover:bg-orange-400',
  },
];

/* ─── Component ───────────────────────────────────────────── */
const Contact = () => {
  const dispatch = useDispatch();
  const { loading, success, error, message } = useSelector((state) => state.contact);

  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '',
    phone: '', subject: '', message: '',
  });

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(submitContactThunk(form)).then((res) => {
      if (!res.error) {
        setForm({ firstName: '', lastName: '', email: '', phone: '', subject: '', message: '' });
      }
    });
  };

  const handleReset = () => dispatch(resetContact());

  return (
    <div className="min-h-screen bg-white dark:bg-[#0B0F19] transition-colors duration-500 flex flex-col relative overflow-hidden">
      {/* Background glows */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -top-32 -left-32 w-[50rem] h-[50rem] bg-accent-purple/10 rounded-full blur-[160px]" />
        <div className="absolute -bottom-32 -right-32 w-[50rem] h-[50rem] bg-accent-blue/10 rounded-full blur-[160px]" />
      </div>

      <PublicNavbar />

      <main className="flex-1 w-full z-10 pt-32 pb-24">
        {/* ── Hero ───────────────────────────────── */}
        <section className="container-max max-w-7xl mx-auto px-6 mb-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent-purple/10 text-accent-purple text-sm font-semibold mb-8 border border-accent-purple/20"
          >
            <RiChatSmile3Line /> Available 24 / 7
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="text-5xl md:text-7xl font-extrabold text-gray-900 dark:text-white mb-6 tracking-tight"
          >
            Let&apos;s start a{' '}
            <span className="text-gradient">conversation</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-xl text-gray-500 dark:text-white/60 max-w-2xl mx-auto leading-relaxed"
          >
            Whether you have questions about features, pricing, or need a live demo — our team is ready to answer everything.
          </motion.p>
        </section>

        {/* ── Info Cards ─────────────────────────── */}
        <section className="container-max max-w-7xl mx-auto px-6 mb-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactItems.map((item, i) => (
              <motion.a
                key={item.label}
                href={item.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
                className="group bg-gray-50 dark:bg-[#12141D] border border-gray-200 dark:border-white/5 rounded-3xl p-8 flex flex-col gap-4 hover:border-accent-purple/30 transition-all hover:shadow-xl dark:shadow-none hover:shadow-accent-purple/5 cursor-pointer"
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 flex items-center justify-center ${item.iconColor} ${item.hoverBg} group-hover:text-white transition-all`}
                >
                  <item.icon className="text-2xl" />
                </div>
                <div>
                  <p className="font-bold text-gray-900 dark:text-white text-lg mb-1">{item.label}</p>
                  <p className="text-sm text-gray-500 dark:text-white/50 mb-2">{item.desc}</p>
                  <p className="text-sm font-semibold text-accent-purple group-hover:text-accent-blue transition-colors">
                    {item.value}
                  </p>
                </div>
              </motion.a>
            ))}
          </div>
        </section>

        {/* ── Main Form + Sidebar ─────────────────── */}
        <section className="container-max max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="grid grid-cols-1 lg:grid-cols-5 gap-0 bg-white dark:bg-[#12141D] rounded-[2.5rem] border border-gray-200 dark:border-white/5 shadow-2xl dark:shadow-none overflow-hidden"
          >
            {/* Sidebar */}
            <div className="lg:col-span-2 relative bg-gradient-to-b from-gray-900 to-[#0d0f1a] p-10 xl:p-14 flex flex-col justify-between overflow-hidden min-h-[520px]">
              <div className="absolute inset-0 z-0">
                <img
                  src="/contact-hero.png"
                  alt=""
                  aria-hidden="true"
                  className="w-full h-full object-cover opacity-30 mix-blend-luminosity"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-gray-900/40 via-gray-900/60 to-gray-900/95" />
              </div>

              <div className="relative z-10">
                <h2 className="text-3xl font-extrabold text-white mb-3">Contact information</h2>
                <p className="text-gray-400 text-base mb-12">
                  We&apos;d love to hear from you. Our team is always here to help.
                </p>
                <ul className="space-y-8">
                  {[
                    { Icon: RiPhoneLine, color: 'text-accent-blue', text: '+1 (800) 555-0199' },
                    { Icon: RiMailSendLine, color: 'text-accent-purple', text: 'support@aisaastype.com' },
                    { Icon: RiMapPinLine, color: 'text-orange-400', text: '100 Innovation Dr, San Francisco CA' },
                  ].map(({ Icon, color, text }) => (
                    <li key={text} className="flex items-center gap-4 text-white">
                      <span className={`w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center ${color} flex-shrink-0`}>
                        <Icon className="text-xl" />
                      </span>
                      <span className="text-base">{text}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative z-10 flex items-center gap-4 mt-16">
                {[RiTwitterXLine, RiLinkedinBoxLine, RiGithubLine].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-all"
                  >
                    <Icon className="text-xl" />
                  </a>
                ))}
              </div>

              {/* Decorative circles */}
              <div className="absolute -bottom-16 -right-16 w-52 h-52 rounded-full border border-white/5 z-0" />
              <div className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full border border-white/5 z-0" />
            </div>

            {/* Form panel */}
            <div className="lg:col-span-3 p-10 xl:p-14">
              <AnimatePresence mode="wait">
                {success ? (
                  /* ─ Success state ─ */
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="h-full flex flex-col items-center justify-center text-center gap-6 py-12"
                  >
                    <div className="w-20 h-20 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center">
                      <RiCheckLine className="text-4xl text-green-500" />
                    </div>
                    <h3 className="text-3xl font-extrabold text-gray-900 dark:text-white">Message Sent!</h3>
                    <p className="text-gray-500 dark:text-white/60 max-w-sm">{message}</p>
                    <button
                      onClick={handleReset}
                      className="mt-4 px-6 py-3 border border-gray-200 dark:border-white/10 rounded-xl text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-white/5 transition font-semibold"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  /* ─ Form state ─ */
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-7"
                  >
                    <div>
                      <h3 className="text-2xl font-extrabold text-gray-900 dark:text-white mb-1">
                        Send us a message
                      </h3>
                      <p className="text-gray-500 dark:text-white/50 text-sm">
                        We&apos;ll get back to you within 24 hours.
                      </p>
                    </div>

                    {/* Error banner */}
                    <AnimatePresence>
                      {error && (
                        <motion.div
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="px-5 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-sm font-medium"
                        >
                          {error}
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Name row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                          First name <span className="text-red-400">*</span>
                        </label>
                        <input name="firstName" value={form.firstName} onChange={handleChange}
                          placeholder="Alex" required className={inputClass} />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                          Last name <span className="text-red-400">*</span>
                        </label>
                        <input name="lastName" value={form.lastName} onChange={handleChange}
                          placeholder="Johnson" required className={inputClass} />
                      </div>
                    </div>

                    {/* Email + Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                          Email <span className="text-red-400">*</span>
                        </label>
                        <input type="email" name="email" value={form.email} onChange={handleChange}
                          placeholder="alex@company.com" required className={inputClass} />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                          Phone <span className="text-gray-400 font-normal">(optional)</span>
                        </label>
                        <input type="tel" name="phone" value={form.phone} onChange={handleChange}
                          placeholder="+1 (555) 000-0000" className={inputClass} />
                      </div>
                    </div>

                    {/* Subject */}
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                        Subject <span className="text-red-400">*</span>
                      </label>
                      <input name="subject" value={form.subject} onChange={handleChange}
                        placeholder="How can we help?" required className={inputClass} />
                    </div>

                    {/* Message */}
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                        Message <span className="text-red-400">*</span>
                      </label>
                      <textarea name="message" value={form.message} onChange={handleChange}
                        rows={5} placeholder="Tell us a little more about what you need..."
                        required className={`${inputClass} resize-none`} />
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full flex items-center justify-center gap-3 py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-bold rounded-2xl hover:bg-gray-700 dark:hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 transform disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                    >
                      {loading ? (
                        <>
                          <RiLoader4Line className="animate-spin text-xl" />
                          Sending…
                        </>
                      ) : (
                        <>
                          Send Message
                          <RiArrowRightLine className="text-xl" />
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
};

export default Contact;
