import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { Button } from '@/components/ui/button';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import {
  Calendar, FileText, Video, Shield, Clock, Brain,
  HeartPulse, Stethoscope, Pill, Activity, ArrowRight,
  CheckCircle, Star, Zap, Microscope, ChevronRight, User,
} from 'lucide-react';

/* ── Animated section wrapper ── */
const FadeUp = ({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/* ── Animated counter ── */
function Counter({ to, suffix = '' }: { to: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = (ts: number) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / 1800, 1);
      setCount(Math.floor((1 - Math.pow(1 - p, 3)) * to));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, to]);
  return <span ref={ref}>{count}{suffix}</span>;
}

/* ========================================================== */

const Index = () => {
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 600], [0, 120]);
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0]);

  const features = [
    { icon: Calendar, title: 'Easy Appointments', description: 'Book appointments with verified doctors in seconds, anytime from any device.' },
    { icon: Video, title: 'Video Consultations', description: 'Connect with healthcare professionals from the comfort of your home.' },
    { icon: FileText, title: 'Digital Records', description: 'Secure medical records anchored on blockchain, accessible instantly.' },
    { icon: Shield, title: 'Secure & Private', description: 'HIPAA compliant. Your data encrypted and protected at every layer.' },
    { icon: Clock, title: '24/7 Availability', description: 'Round-the-clock healthcare support — emergencies never wait.' },
    { icon: Brain, title: 'AI-Powered Insights', description: 'Smart health dashboards and predictive analytics for better care.' },
  ];

  const services = [
    { icon: HeartPulse, title: 'Cardiology', desc: 'Heart & vascular experts', color: 'text-red-500', light: 'bg-red-50' },
    { icon: Stethoscope, title: 'General Medicine', desc: 'Primary care physicians', color: 'text-blue-500', light: 'bg-blue-50' },
    { icon: Microscope, title: 'Diagnostics', desc: 'Lab tests & advanced imaging', color: 'text-purple-500', light: 'bg-purple-50' },
    { icon: Pill, title: 'Pharmacy', desc: 'Prescription management', color: 'text-green-500', light: 'bg-green-50' },
    { icon: Activity, title: 'Neurology', desc: 'Brain & nervous system', color: 'text-orange-500', light: 'bg-orange-50' },
    { icon: Zap, title: 'Emergency Care', desc: '24/7 urgent medical services', color: 'text-yellow-500', light: 'bg-yellow-50' },
  ];

  const stats = [
    { value: 50000, display: '50K+', label: 'Patients Served' },
    { value: 500, display: '500+', label: 'Expert Doctors' },
    { value: 98, display: '98%', label: 'Satisfaction Rate' },
    { value: 24, display: '24/7', label: 'Always Available' },
  ];

  const testimonials = [
    { name: 'Sarah Johnson', role: 'Patient', content: 'MediCare Connect made finding a specialist effortless. Booked within minutes!', rating: 5, avatar: 'SJ' },
    { name: 'Dr. Michael Chen', role: 'Cardiologist', content: 'Managing my practice has never been smoother. The platform is beautifully built.', rating: 5, avatar: 'MC' },
    { name: 'Emily Rodriguez', role: 'Patient', content: 'The video consultation feature saved me a 2-hour commute. Incredible experience!', rating: 5, avatar: 'ER' },
  ];

  const steps = [
    { step: '1', title: 'Create Account', desc: 'Sign up as a patient or doctor in under 2 minutes. No paperwork required.' },
    { step: '2', title: 'Find Your Doctor', desc: 'Browse verified specialists filtered by specialty, experience, and availability.' },
    { step: '3', title: 'Book & Connect', desc: 'Schedule instantly or join a video consultation from anywhere in the world.' },
  ];

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-white">
      <Navbar />

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
        {/* Soft gradient background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-[#f5f5f7] via-white to-white" />
          {/* Soft blue orb top-right */}
          <motion.div
            animate={{ scale: [1, 1.08, 1], opacity: [0.5, 0.7, 0.5] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-[-5%] right-[-5%] w-[700px] h-[700px] rounded-full bg-[hsl(211,100%,50%,0.06)] blur-[80px]"
          />
          {/* Soft teal orb bottom-left */}
          <motion.div
            animate={{ scale: [1, 1.12, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
            className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] rounded-full bg-[hsl(211,100%,70%,0.06)] blur-[80px]"
          />
        </div>

        <div className="max-w-6xl mx-auto px-6 relative z-10 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: Text */}
            <motion.div style={{ y: heroY, opacity: heroOpacity }}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[hsl(211,100%,50%,0.08)] border border-[hsl(211,100%,50%,0.15)] text-[hsl(211,100%,45%)] text-xs font-semibold mb-8 tracking-wide"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[hsl(211,100%,50%)] animate-pulse" />
                Next-Gen Healthcare Platform
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="text-[64px] md:text-[80px] font-bold text-[#1d1d1f] leading-[1.05] tracking-[-0.04em] mb-6"
              >
                Your Health,<br />
                <span className="gradient-primary-text animate-gradient-shift">
                  Reimagined.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-[#6e6e73] text-xl leading-relaxed mb-10 max-w-lg font-light"
              >
                Experience the future of medicine. Book appointments, track data, and connect with experts in an environment designed for ultimate clarity and care.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="flex flex-wrap gap-4 mb-12"
              >
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[hsl(211,100%,50%)] text-white font-semibold text-sm shadow-[0_4px_24px_hsl(211,100%,50%,0.3)] hover:bg-[hsl(211,100%,44%)] hover:shadow-[0_6px_30px_hsl(211,100%,50%,0.4)] transition-all duration-300 hover:scale-[1.02]"
                >
                  Start Your Journey
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/doctors"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#f5f5f7] text-[#1d1d1f] font-semibold text-sm hover:bg-[#e8e8ed] transition-all duration-300 hover:scale-[1.02]"
                >
                  Explore Specialists
                </Link>
              </motion.div>

              {/* Trust row */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.7 }}
                className="flex items-center gap-6"
              >
                <div className="flex -space-x-2.5">
                  {['A', 'B', 'C', 'D'].map((l) => (
                    <div key={l} className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 border-2 border-white flex items-center justify-center text-white text-xs font-bold shadow-sm">
                      {l}
                    </div>
                  ))}
                </div>
                <div className="text-[#6e6e73] text-sm">
                  <span className="font-semibold text-[#1d1d1f] block">50,000+</span>
                  patients trust us
                </div>
                <div className="h-8 w-px bg-black/10" />
                <div className="flex items-center gap-1.5">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <span className="font-semibold text-[#1d1d1f] text-sm">4.9/5</span>
                </div>
              </motion.div>
            </motion.div>

            {/* Right: Floating UI Cards */}
            <div className="hidden lg:flex justify-center relative h-[580px]">
              {/* Main card */}
              <motion.div
                initial={{ opacity: 0, y: 40, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 1, delay: 0.4, ease: [0.23, 1, 0.32, 1] }}
                className="absolute top-[8%] right-0 w-[340px] bg-white rounded-3xl p-6 border border-black/[0.06] shadow-[0_20px_60px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-transform duration-500"
              >
                <div className="flex justify-between items-center mb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-blue-50 flex items-center justify-center">
                      <Activity className="w-5 h-5 text-blue-500" />
                    </div>
                    <div>
                      <p className="text-[#1d1d1f] font-semibold text-sm">Live Vitals</p>
                      <p className="text-[#6e6e73] text-xs">Real-time tracking</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-green-50 text-green-600 text-xs font-semibold">Live</span>
                </div>
                <div>
                  <p className="text-[#6e6e73] text-xs mb-1">Heart Rate</p>
                  <div className="flex items-end gap-1.5 mb-4">
                    <span className="text-4xl font-bold text-[#1d1d1f]">72</span>
                    <span className="text-[#6e6e73] text-sm mb-1">bpm</span>
                  </div>
                  <div className="h-10 w-full flex items-end gap-1">
                    {[40, 60, 45, 80, 55, 90, 65, 72, 50, 85, 70, 78].map((h, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{ duration: 0.8, delay: 0.6 + i * 0.04 }}
                        className="flex-1 rounded-t-sm"
                        style={{ background: `hsl(211,100%,${45 + (h / 90) * 15}%)` }}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Doctor card */}
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute bottom-[22%] left-[-2%] w-[230px] bg-white rounded-2xl p-4 border border-black/[0.06] shadow-[0_10px_40px_rgba(0,0,0,0.08)]"
              >
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center shrink-0">
                    <User className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-[#1d1d1f] font-semibold text-sm">Dr. Sarah Cole</p>
                    <p className="text-green-500 text-xs flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" />
                      Available now
                    </p>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-black/[0.05] flex items-center justify-between">
                  <span className="text-[#6e6e73] text-xs">Next slot: 2:30 PM</span>
                  <button className="text-xs px-3 py-1 rounded-full bg-blue-50 text-blue-600 font-semibold hover:bg-blue-100 transition-colors">Book</button>
                </div>
              </motion.div>

              {/* Security badge */}
              <motion.div
                animate={{ y: [0, 14, 0] }}
                transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
                className="absolute top-[14%] left-[8%] bg-white rounded-2xl px-4 py-3 border border-black/[0.06] shadow-[0_8px_30px_rgba(0,0,0,0.07)] flex items-center gap-2.5"
              >
                <div className="w-9 h-9 rounded-xl bg-green-50 flex items-center justify-center shrink-0">
                  <Shield className="w-4 h-4 text-green-500" />
                </div>
                <div>
                  <p className="text-[#1d1d1f] font-semibold text-xs">HIPAA Compliant</p>
                  <p className="text-[#6e6e73] text-[10px]">256-bit encryption</p>
                </div>
              </motion.div>

              {/* Appointment badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 1.2 }}
                className="absolute bottom-[10%] right-[5%] bg-white rounded-2xl px-4 py-3 border border-black/[0.06] shadow-[0_8px_30px_rgba(0,0,0,0.07)] flex items-center gap-2.5"
              >
                <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                  <Calendar className="w-4 h-4 text-blue-500" />
                </div>
                <div>
                  <p className="text-[#1d1d1f] font-semibold text-xs">Appointment</p>
                  <p className="text-[#6e6e73] text-[10px]">Confirmed — Today 3:00 PM</p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="py-16 bg-[#f5f5f7] section-divider">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <FadeUp key={i} delay={i * 0.08}>
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-[#1d1d1f] mb-1 tracking-tight">
                    {stat.display}
                  </div>
                  <p className="text-[#6e6e73] text-sm font-medium">{stat.label}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="py-28 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <FadeUp>
            <div className="text-center mb-16">
              <div className="chip bg-blue-50 text-blue-600 mb-4 mx-auto">Why MediCare Connect</div>
              <h2 className="text-4xl md:text-5xl font-bold text-[#1d1d1f] mb-4 tracking-tight">
                Healthcare, <span className="gradient-primary-text">Elevated</span>
              </h2>
              <p className="text-[#6e6e73] text-lg max-w-xl mx-auto font-light">
                We've rebuilt the healthcare experience from the ground up — faster, smarter, and more human.
              </p>
            </div>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((feature, i) => (
              <FadeUp key={i} delay={i * 0.07}>
                <div className="group bg-white border border-black/[0.07] rounded-2xl p-7 hover:shadow-[0_8px_40px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 cursor-default">
                  <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-blue-100 transition-colors duration-300">
                    <feature.icon className="w-6 h-6 text-blue-500" />
                  </div>
                  <h3 className="text-base font-semibold mb-2 text-[#1d1d1f]">{feature.title}</h3>
                  <p className="text-[#6e6e73] text-sm leading-relaxed">{feature.description}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="py-28 bg-[#f5f5f7] section-divider">
        <div className="max-w-6xl mx-auto px-6">
          <FadeUp>
            <div className="text-center mb-16">
              <div className="chip bg-purple-50 text-purple-600 mb-4 mx-auto">Specialties</div>
              <h2 className="text-4xl md:text-5xl font-bold text-[#1d1d1f] mb-4 tracking-tight">
                World-Class <span className="gradient-primary-text">Specialties</span>
              </h2>
              <p className="text-[#6e6e73] text-lg max-w-xl mx-auto font-light">
                Connect with verified specialists across every medical discipline.
              </p>
            </div>
          </FadeUp>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {services.map((s, i) => (
              <FadeUp key={i} delay={i * 0.06}>
                <Link to="/register">
                  <div className="group bg-white border border-black/[0.06] rounded-2xl p-6 hover:shadow-[0_8px_40px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 cursor-pointer">
                    <div className={`w-12 h-12 ${s.light} rounded-2xl flex items-center justify-center mb-4`}>
                      <s.icon className={`w-6 h-6 ${s.color}`} />
                    </div>
                    <h4 className="font-semibold text-[#1d1d1f] mb-1 text-sm">{s.title}</h4>
                    <p className="text-[#6e6e73] text-xs mb-3">{s.desc}</p>
                    <div className={`flex items-center gap-1 text-xs font-semibold ${s.color}`}>
                      Learn more <ChevronRight className="w-3 h-3" />
                    </div>
                  </div>
                </Link>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-28 bg-white section-divider">
        <div className="max-w-6xl mx-auto px-6">
          <FadeUp>
            <div className="text-center mb-16">
              <div className="chip bg-blue-50 text-blue-600 mb-4 mx-auto">Simple Process</div>
              <h2 className="text-4xl md:text-5xl font-bold text-[#1d1d1f] mb-4 tracking-tight">How It Works</h2>
              <p className="text-[#6e6e73] text-lg font-light">Get started in 3 simple steps.</p>
            </div>
          </FadeUp>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connector line */}
            <div className="hidden md:block absolute top-12 left-[20%] right-[20%] h-px bg-gradient-to-r from-blue-100 via-blue-300 to-blue-100" />
            {steps.map((item, i) => (
              <FadeUp key={i} delay={i * 0.12}>
                <div className="text-center relative">
                  <div className="w-24 h-24 gradient-primary rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-[0_8px_24px_hsl(211,100%,50%,0.25)]">
                    <span className="text-white font-bold text-3xl">{item.step}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-[#1d1d1f] mb-2">{item.title}</h3>
                  <p className="text-[#6e6e73] text-sm">{item.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-28 bg-[#f5f5f7] section-divider">
        <div className="max-w-6xl mx-auto px-6">
          <FadeUp>
            <div className="text-center mb-16">
              <div className="chip bg-yellow-50 text-yellow-600 mb-4 mx-auto">Testimonials</div>
              <h2 className="text-4xl md:text-5xl font-bold text-[#1d1d1f] mb-4 tracking-tight">
                Loved by <span className="gradient-primary-text">Thousands</span>
              </h2>
            </div>
          </FadeUp>

          <div className="grid md:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <FadeUp key={i} delay={i * 0.1}>
                <div className="bg-white border border-black/[0.06] rounded-2xl p-7 hover:shadow-[0_8px_40px_rgba(0,0,0,0.07)] hover:-translate-y-1 transition-all duration-300">
                  <div className="flex gap-0.5 mb-4">
                    {[...Array(t.rating)].map((_, j) => (
                      <Star key={j} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-[#1d1d1f] mb-6 text-sm leading-relaxed">"{t.content}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 gradient-primary rounded-full flex items-center justify-center shrink-0">
                      <span className="text-white font-bold text-xs">{t.avatar}</span>
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-[#1d1d1f]">{t.name}</p>
                      <p className="text-xs text-[#6e6e73]">{t.role}</p>
                    </div>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-28 bg-white section-divider">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <FadeUp>
            <div className="bg-gradient-to-br from-[hsl(211,100%,50%)] to-[hsl(200,100%,55%)] rounded-3xl p-16 shadow-[0_20px_60px_hsl(211,100%,50%,0.25)]">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">
                Ready to Transform<br />Your Healthcare?
              </h2>
              <p className="text-white/80 text-lg mb-10 max-w-xl mx-auto font-light">
                Join 50,000+ patients and 500+ doctors who made MediCare Connect their healthcare home.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-[hsl(211,100%,45%)] font-semibold text-sm hover:bg-white/90 transition-all duration-300 hover:scale-[1.02] shadow-sm"
                >
                  <CheckCircle className="w-4 h-4" />
                  Create Free Account
                </Link>
                <Link
                  to="/doctors"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white/15 text-white font-semibold text-sm hover:bg-white/25 transition-all duration-300 hover:scale-[1.02]"
                >
                  Browse Doctors
                </Link>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
