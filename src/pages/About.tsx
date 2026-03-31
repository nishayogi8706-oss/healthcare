import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { Heart, Shield, Users, Zap, CheckCircle, Star } from 'lucide-react';

const FadeUp = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-50px' }}
    transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

const values = [
  { icon: Heart, title: 'Patient First', desc: 'Every decision we make centers on the patient experience and outcomes.' },
  { icon: Shield, title: 'Privacy & Security', desc: 'HIPAA compliant. Blockchain-verified. Your data is yours, always.' },
  { icon: Users, title: 'Accessible Care', desc: 'Breaking down barriers so quality healthcare reaches everyone.' },
  { icon: Zap, title: 'Innovation', desc: 'Continuously pushing the boundary with AI, blockchain, and telemedicine.' },
];

const team = [
  { name: 'Dr. Amara Singh', role: 'Chief Medical Officer', specialty: 'Internal Medicine · 20 yrs', letter: 'A' },
  { name: 'James Carter', role: 'CEO & Co-Founder', specialty: 'Health Tech Entrepreneur', letter: 'J' },
  { name: 'Dr. Lisa Chen', role: 'Head of AI Research', specialty: 'Computational Medicine', letter: 'L' },
  { name: 'Marcus Williams', role: 'CTO', specialty: 'Blockchain & Security', letter: 'M' },
];

const About = () => (
  <div className="min-h-screen flex flex-col">
    <Navbar />

    {/* Hero */}
    <section className="gradient-primary pt-44 pb-28 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-white/10 animate-morph" />
      </div>
      <div className="container mx-auto px-4 max-w-7xl text-center relative z-10">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <div className="chip bg-white/20 text-white mb-4 mx-auto">Our Story</div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 font-display leading-tight">
            Reimagining Healthcare<br />for Everyone
          </h1>
          <p className="text-white/80 text-xl max-w-2xl mx-auto">
            MediCare Connect was founded on a simple belief: quality healthcare should be accessible, transparent, and empowering for every person.
          </p>
        </motion.div>
      </div>
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" className="w-full"><path d="M0 60V30C360 0 720 60 1080 30C1260 15 1360 40 1440 30V60H0Z" fill="hsl(230, 40%, 3%)" /></svg>
      </div>
    </section>

    {/* Mission */}
    <section className="py-20">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <FadeUp>
            <div>
              <div className="chip bg-primary/10 text-primary mb-4">Our Mission</div>
              <h2 className="text-4xl font-bold mb-6 font-display">Healthcare That Puts <span className="gradient-primary-text">You</span> in Control</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We built MediCare Connect because we saw firsthand how frustrating and fragmented healthcare could be. Lost records, long wait times, disconnected providers — we decided to fix it.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Today, our platform connects 50,000+ patients with 500+ verified specialists, powered by cutting-edge technology including blockchain for record security and AI for health insights.
              </p>
              <div className="space-y-3">
                {['HIPAA Compliant Security', 'Blockchain-verified Records', 'AI-powered Health Insights', '24/7 Support'].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-sm font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeUp>
          <FadeUp delay={0.2}>
            <div className="relative">
              <div className="w-full aspect-square max-w-md mx-auto relative">
                <div className="absolute inset-0 gradient-primary rounded-3xl opacity-10 animate-morph" />
                <div className="absolute inset-8 gradient-primary rounded-3xl flex items-center justify-center">
                  <div className="text-center text-white">
                    <Heart className="w-16 h-16 mx-auto mb-4" />
                    <div className="text-5xl font-bold mb-2">50K+</div>
                    <div className="text-white/80">Patients Served</div>
                  </div>
                </div>
                <div className="absolute -top-4 -right-4 glass rounded-2xl p-4 w-40">
                  <div className="flex gap-0.5 mb-1">{[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />)}</div>
                  <p className="text-xs font-medium">4.9/5 from 10K+ reviews</p>
                </div>
                <div className="absolute -bottom-4 -left-4 glass rounded-2xl p-4">
                  <div className="text-2xl font-bold gradient-primary-text">500+</div>
                  <div className="text-xs text-muted-foreground">Verified Doctors</div>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>

    {/* Values */}
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 max-w-7xl">
        <FadeUp>
          <div className="text-center mb-12">
            <div className="chip bg-primary/10 text-primary mb-4 mx-auto">Core Values</div>
            <h2 className="text-4xl font-bold font-display">What We Stand For</h2>
          </div>
        </FadeUp>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <FadeUp key={i} delay={i * 0.1}>
              <Card className="card-hover border border-white/5 shadow-float text-center group glass">
                <CardContent className="pt-8 pb-6">
                  <div className="w-14 h-14 gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-primary-sm transition-transform duration-300 group-hover:scale-110">
                    <v.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2 font-display">{v.title}</h3>
                  <p className="text-muted-foreground text-sm">{v.desc}</p>
                </CardContent>
              </Card>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>

    {/* Team */}
    <section className="py-20">
      <div className="container mx-auto px-4 max-w-7xl">
        <FadeUp>
          <div className="text-center mb-12">
            <div className="chip bg-secondary/10 text-secondary mb-4 mx-auto">The Team</div>
            <h2 className="text-4xl font-bold font-display">Meet the People Behind <span className="gradient-primary-text">MediCare</span></h2>
          </div>
        </FadeUp>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, i) => (
            <FadeUp key={i} delay={i * 0.1}>
              <Card className="card-hover border-0 shadow-float text-center group">
                <CardContent className="pt-8 pb-6">
                  <div className="w-20 h-20 gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-primary transition-transform duration-300 group-hover:scale-110">
                    <span className="text-white font-bold text-2xl">{member.letter}</span>
                  </div>
                  <h3 className="font-semibold font-display">{member.name}</h3>
                  <p className="text-primary text-sm font-medium">{member.role}</p>
                  <p className="text-muted-foreground text-xs mt-1">{member.specialty}</p>
                </CardContent>
              </Card>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-20 gradient-primary relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 right-0 w-80 h-80 rounded-full bg-white/10 animate-morph" />
      </div>
      <div className="container mx-auto px-4 max-w-7xl text-center relative z-10">
        <FadeUp>
          <h2 className="text-4xl font-bold text-white mb-4 font-display">Be Part of the Healthcare Revolution</h2>
          <p className="text-white/80 text-lg mb-8">Join us in making quality healthcare accessible to all.</p>
          <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90 font-semibold px-10 shadow-float hover:-translate-y-0.5 transition-all">
            <Link to="/register">Get Started Today</Link>
          </Button>
        </FadeUp>
      </div>
    </section>

    <Footer />
  </div>
);

export default About;
