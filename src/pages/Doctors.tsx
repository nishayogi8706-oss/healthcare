import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { supabase } from '@/integrations/supabase/client';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { CheckCircle, Star, Search, Stethoscope, Clock } from 'lucide-react';

interface Doctor {
  id: string;
  specialty: string;
  years_experience: number | null;
  consultation_fee: number | null;
  is_verified: boolean;
  profile: { full_name: string; email: string } | null;
}

const specialties = ['All', 'Cardiology', 'General Practice', 'Neurology', 'Dermatology', 'Orthopedics', 'Pediatrics'];

const Doctors = () => {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedSpec, setSelectedSpec] = useState('All');

  useEffect(() => {
    const fetchDoctors = async () => {
      const { data } = await supabase
        .from('doctors')
        .select(`id, specialty, years_experience, consultation_fee, is_verified, profile:profiles!doctors_user_id_fkey(full_name, email)`)
        .eq('is_verified', true);
      if (data) setDoctors(data as unknown as Doctor[]);
      setLoading(false);
    };
    fetchDoctors();
  }, []);

  const filtered = doctors.filter((d) => {
    const name = d.profile?.full_name?.toLowerCase() || '';
    const spec = d.specialty?.toLowerCase() || '';
    const q = search.toLowerCase();
    const matchSearch = name.includes(q) || spec.includes(q);
    const matchSpec = selectedSpec === 'All' || d.specialty === selectedSpec;
    return matchSearch && matchSpec;
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-40 pb-24 gradient-primary overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-white/10 animate-morph" />
        </div>
        <div className="container mx-auto px-4 max-w-7xl relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="chip bg-white/20 text-white mb-4 mx-auto">500+ Verified Specialists</div>
            <h1 className="text-5xl font-bold text-white mb-4 font-display">Find Your Doctor</h1>
            <p className="text-white/80 text-lg max-w-xl mx-auto mb-8">
              Connect with board-certified specialists across all medical disciplines.
            </p>
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Search by name or specialty..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-12 h-14 text-base bg-card border border-white/10 shadow-float rounded-xl"
              />
            </div>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" className="w-full"><path d="M0 60V30C360 0 720 60 1080 30C1260 15 1360 40 1440 30V60H0Z" fill="hsl(230, 40%, 3%)" /></svg>
        </div>
      </section>

      {/* Filters */}
      <div className="py-6 bg-card/80 backdrop-blur-md border-b border-white/10 sticky top-[72px] z-10">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex gap-3 overflow-x-auto pb-1 no-scrollbar">
            {specialties.map((spec) => (
              <button
                key={spec}
                onClick={() => setSelectedSpec(spec)}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${selectedSpec === spec ? 'gradient-primary text-white shadow-primary-sm' : 'bg-muted text-muted-foreground hover:bg-muted/80'}`}
              >
                {spec}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Doctors Grid */}
      <section className="py-16 flex-1">
        <div className="container mx-auto px-4 max-w-7xl">
          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="skeleton h-56 rounded-2xl" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20">
              <Stethoscope className="w-16 h-16 text-muted-foreground/40 mx-auto mb-4" />
              <p className="text-muted-foreground text-lg">No doctors found. Try a different search.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((doc, i) => (
                <motion.div
                  key={doc.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Card className="card-hover border border-white/10 glass overflow-hidden group glow-card">
                    <div className="h-1 gradient-primary" />
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center flex-shrink-0 shadow-primary-sm transition-transform duration-300 group-hover:scale-110">
                          <span className="text-white font-bold text-xl">
                            {doc.profile?.full_name?.charAt(0) || 'D'}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-0.5">
                            <h3 className="font-semibold font-display truncate">
                              Dr. {doc.profile?.full_name || 'Unknown'}
                            </h3>
                            {doc.is_verified && (
                              <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                            )}
                          </div>
                          <Badge className="bg-primary/10 text-primary border-0 text-xs">
                            {doc.specialty}
                          </Badge>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3 mb-5">
                        <div className="bg-muted/50 rounded-xl p-3 text-center">
                          <p className="text-sm font-bold">{doc.years_experience || 0}+ yrs</p>
                          <p className="text-xs text-muted-foreground">Experience</p>
                        </div>
                        <div className="bg-muted/50 rounded-xl p-3 text-center">
                          <div className="flex items-center justify-center gap-1 mb-0.5">
                            <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                            <p className="text-sm font-bold">4.9</p>
                          </div>
                          <p className="text-xs text-muted-foreground">Rating</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 mb-4 text-xs text-muted-foreground">
                        <Clock className="w-3 h-3" />
                        <span>Mon–Fri, 9:00 AM – 5:00 PM</span>
                      </div>

                      {doc.consultation_fee && (
                        <p className="text-sm text-muted-foreground mb-4">
                          Consultation: <span className="font-semibold text-foreground">${doc.consultation_fee}</span>
                        </p>
                      )}

                      <Button asChild className="w-full gradient-primary text-white" size="sm">
                        <Link to={`/patient/book/${doc.id}`}>Book Appointment</Link>
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Doctors;
