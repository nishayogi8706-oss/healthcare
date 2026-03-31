import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { supabase } from '@/integrations/supabase/client';
import { Search, Users, Calendar } from 'lucide-react';

interface Patient {
  full_name: string;
  email: string;
  lastVisit: string;
  appointmentCount: number;
}

const DoctorPatients = () => {
  const { user } = useAuth();
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      if (!user) return;
      const { data: docData } = await supabase.from('doctors').select('id').eq('user_id', user.id).maybeSingle();
      if (!docData) { setLoading(false); return; }
      const { data: apts } = await supabase
        .from('appointments')
        .select(`appointment_date, status, patient:profiles!appointments_patient_id_fkey(full_name, email)`)
        .eq('doctor_id', docData.id)
        .order('appointment_date', { ascending: false });

      if (apts) {
        const map: Record<string, Patient> = {};
        for (const apt of apts as any[]) {
          const email = apt.patient?.email || 'unknown';
          if (!map[email]) {
            map[email] = { full_name: apt.patient?.full_name || 'Unknown', email, lastVisit: apt.appointment_date, appointmentCount: 0 };
          }
          map[email].appointmentCount++;
        }
        setPatients(Object.values(map));
      }
      setLoading(false);
    };
    fetchData();
  }, [user]);

  const filtered = patients.filter(p =>
    p.full_name.toLowerCase().includes(search.toLowerCase()) ||
    p.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h2 className="text-3xl font-bold font-display">My Patients</h2>
        <p className="text-muted-foreground">{patients.length} unique patients</p>
      </div>

      <div className="relative mb-6 max-w-md">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input placeholder="Search patients..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-11 h-12" />
      </div>

      <Card className="border-0 shadow-float">
        <CardHeader><CardTitle className="font-display">Patient List</CardTitle></CardHeader>
        <CardContent>
          {loading ? (
            <div className="space-y-3">{[...Array(5)].map((_, i) => <div key={i} className="skeleton h-14 rounded-xl" />)}</div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-12">
              <Users className="w-12 h-12 text-muted-foreground/40 mx-auto mb-3" />
              <p className="text-muted-foreground">No patients found</p>
            </div>
          ) : (
            <div className="space-y-2">
              {filtered.map((patient, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-muted/40 rounded-xl hover:bg-muted/60 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-bold text-sm">{patient.full_name.charAt(0)}</span>
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{patient.full_name}</p>
                      <p className="text-xs text-muted-foreground">{patient.email}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{patient.appointmentCount} visits</p>
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      Last: {patient.lastVisit ? new Date(patient.lastVisit).toLocaleDateString() : 'N/A'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </DashboardLayout>
  );
};

export default DoctorPatients;
