import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { Search, CheckCircle, Star, Clock, Stethoscope, ArrowRight } from 'lucide-react';

interface Doctor {
  id: string;
  specialty: string;
  years_experience: number | null;
  consultation_fee: number | null;
  is_verified: boolean | null;
  profile: { full_name: string } | null;
}

const FindDoctors = () => {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchDoctors = async () => {
      const { data } = await supabase
        .from('doctors')
        .select('id, specialty, years_experience, consultation_fee, is_verified, profile:profiles!doctors_user_id_fkey(full_name)');
      if (data) setDoctors(data as unknown as Doctor[]);
      setLoading(false);
    };
    fetchDoctors();
  }, []);

  const filtered = doctors.filter((d) => {
    const name = d.profile?.full_name?.toLowerCase() || '';
    const spec = d.specialty?.toLowerCase() || '';
    const q = search.toLowerCase();
    return name.includes(q) || spec.includes(q);
  });

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h2 className="text-3xl font-bold mb-1 font-display">Find Doctors</h2>
        <p className="text-muted-foreground">Browse verified doctors and book an appointment</p>
      </div>

      {/* Search */}
      <div className="relative mb-6 max-w-lg">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          placeholder="Search by name or specialty..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-11 h-12"
        />
      </div>

      {loading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[...Array(6)].map((_, i) => <div key={i} className="skeleton h-52 rounded-2xl" />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20">
          <Stethoscope className="w-14 h-14 text-muted-foreground/40 mx-auto mb-3" />
          <p className="text-muted-foreground">No doctors found for "{search}"</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((doc, i) => (
            <motion.div
              key={doc.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <Card className="card-hover border-0 shadow-float overflow-hidden group">
                <div className="h-1 gradient-primary" />
                <CardContent className="pt-5">
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-14 h-14 gradient-primary rounded-2xl flex items-center justify-center flex-shrink-0 shadow-primary-sm transition-transform duration-300 group-hover:scale-110">
                      <span className="text-white font-bold text-lg">
                        {doc.profile?.full_name?.charAt(0) || 'D'}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 mb-1">
                        <p className="font-semibold font-display truncate">
                          Dr. {doc.profile?.full_name || 'Unknown'}
                        </p>
                        {doc.is_verified && <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />}
                      </div>
                      <Badge className="bg-primary/10 text-primary border-0 text-xs">{doc.specialty}</Badge>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 mb-4">
                    <div className="bg-muted/40 rounded-xl p-2 text-center">
                      <p className="text-sm font-bold">{doc.years_experience || 0}+</p>
                      <p className="text-[10px] text-muted-foreground">Yrs Exp</p>
                    </div>
                    <div className="bg-muted/40 rounded-xl p-2 text-center">
                      <div className="flex items-center justify-center gap-0.5">
                        <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        <p className="text-sm font-bold">4.9</p>
                      </div>
                      <p className="text-[10px] text-muted-foreground">Rating</p>
                    </div>
                    <div className="bg-muted/40 rounded-xl p-2 text-center">
                      <p className="text-sm font-bold">{doc.consultation_fee ? `$${doc.consultation_fee}` : 'Free'}</p>
                      <p className="text-[10px] text-muted-foreground">Fee</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-4">
                    <Clock className="w-3 h-3" />
                    Mon–Fri · 9:00 AM – 5:00 PM
                  </div>

                  <Button asChild className="w-full gradient-primary text-white" size="sm">
                    <Link to={`/patient/book/${doc.id}`}>
                      Book Appointment <ArrowRight className="w-4 h-4 ml-1" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
};

export default FindDoctors;
