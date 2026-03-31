import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { HeartPulse, Stethoscope, Pill, Activity, Calendar, Video, FileText, Shield, Brain, Microscope, Zap, Clock } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const FadeUp = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-50px' }}
    transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

const services = [
  { icon: HeartPulse, title: 'Cardiology', desc: 'Comprehensive heart care from diagnostics to complex interventions by board-certified cardiologists.', color: 'text-red-500', bg: 'bg-red-50', borderColor: 'border-red-200' },
  { icon: Brain, title: 'Neurology', desc: 'Expert care for brain and nervous system conditions. Advanced diagnostics and personalized treatment plans.', color: 'text-purple-500', bg: 'bg-purple-50', borderColor: 'border-purple-200' },
  { icon: Stethoscope, title: 'General Medicine', desc: 'Primary care for all ages. Your first point of contact for any health concern.', color: 'text-blue-500', bg: 'bg-blue-50', borderColor: 'border-blue-200' },
  { icon: Microscope, title: 'Diagnostics', desc: 'State-of-the-art laboratory tests and advanced imaging services for accurate diagnosis.', color: 'text-teal-500', bg: 'bg-teal-50', borderColor: 'border-teal-200' },
  { icon: Pill, title: 'Pharmacy', desc: 'Integrated prescription management. Refill prescriptions and track your medication schedule easily.', color: 'text-green-500', bg: 'bg-green-50', borderColor: 'border-green-200' },
  { icon: Activity, title: 'Orthopedics', desc: 'Bone, joint, and muscle specialists for everything from sports injuries to joint replacement.', color: 'text-orange-500', bg: 'bg-orange-50', borderColor: 'border-orange-200' },
  { icon: Video, title: 'Telemedicine', desc: 'Consult with top doctors from anywhere in the world via secure HD video calls.', color: 'text-indigo-500', bg: 'bg-indigo-50', borderColor: 'border-indigo-200' },
  { icon: Zap, title: 'Emergency Care', desc: 'Immediate medical attention 24/7. Fast track emergency response for urgent needs.', color: 'text-yellow-600', bg: 'bg-yellow-50', borderColor: 'border-yellow-200' },
  { icon: FileText, title: 'Blockchain Records', desc: 'Your medical history secured on the blockchain. Immutable, private, and instantly accessible.', color: 'text-pink-500', bg: 'bg-pink-50', borderColor: 'border-pink-200' },
];

const Services = () => (
  <div className="min-h-screen flex flex-col">
    <Navbar />

    {/* Hero */}
    <section className="gradient-primary pt-40 pb-24 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-white/10 animate-morph" />
        <div className="absolute bottom-0 left-0 w-60 h-60 rounded-full bg-white/5 animate-morph" style={{ animationDelay: '3s' }} />
      </div>
      <div className="container mx-auto px-4 max-w-7xl relative z-10 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <div className="chip bg-white/20 text-white mb-4 mx-auto">9 Core Specialties</div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 font-display">Our Services</h1>
          <p className="text-white/80 text-xl max-w-2xl mx-auto">
            World-class healthcare solutions built around you — accessible, affordable, and always available.
          </p>
        </motion.div>
      </div>
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" className="w-full"><path d="M0 60V30C360 0 720 60 1080 30C1260 15 1360 40 1440 30V60H0Z" fill="hsl(230, 40%, 3%)" /></svg>
      </div>
    </section>

    {/* Services Grid */}
    <section className="py-20">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <FadeUp key={i} delay={i * 0.06}>
              <Card className={`card-hover border border-white/10 glass overflow-hidden group glow-card`}>
                <CardContent className="pt-6">
                  <div className={`w-14 h-14 ${service.bg} rounded-2xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110`}>
                    <service.icon className={`w-7 h-7 ${service.color}`} />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 font-display">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">{service.desc}</p>
                </CardContent>
              </Card>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 max-w-7xl text-center">
        <FadeUp>
          <h2 className="text-4xl font-bold mb-4 font-display">Ready to Get Started?</h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">Join thousands using MediCare Connect. Sign up free and access all services today.</p>
          <div className="flex gap-4 justify-center">
            <Button asChild size="lg" className="gradient-primary text-white shadow-primary hover:shadow-primary-lg transition-all hover:-translate-y-0.5">
              <Link to="/register">Create Free Account</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/doctors">Browse Doctors</Link>
            </Button>
          </div>
        </FadeUp>
      </div>
    </section>

    <Footer />
  </div>
);

export default Services;
