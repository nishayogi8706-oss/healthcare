import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { motion } from 'framer-motion';
import { Calendar, Clock, CheckCircle, XCircle, Users, FileText, Activity } from 'lucide-react';

interface Appointment {
  id: string;
  appointment_date: string;
  appointment_time: string;
  status: string;
  reason: string;
  notes: string | null;
  patient: { full_name: string; email: string } | null;
}

const statusColors: Record<string, string> = {
  scheduled: 'bg-blue-100 text-blue-700',
  confirmed: 'bg-green-100 text-green-700',
  completed: 'bg-gray-100 text-gray-600',
  cancelled: 'bg-red-100 text-red-600',
};

const DoctorDashboard = () => {
  const { user, profile } = useAuth();
  const { toast } = useToast();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [doctorId, setDoctorId] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      if (!user) return;
      const { data: docData } = await supabase
        .from('doctors')
        .select('id')
        .eq('user_id', user.id)
        .maybeSingle();
      if (!docData) { setLoading(false); return; }
      setDoctorId(docData.id);
      const { data: apts } = await supabase
        .from('appointments')
        .select(`id, appointment_date, appointment_time, status, reason, notes, patient:profiles!appointments_patient_id_fkey(full_name, email)`)
        .eq('doctor_id', docData.id)
        .order('appointment_date', { ascending: true })
        .limit(20);
      if (apts) setAppointments(apts as unknown as Appointment[]);
      setLoading(false);
    };
    fetchData();
  }, [user]);

  const handleUpdateStatus = async (id: string, status: string) => {
    const { error } = await supabase.from('appointments').update({ status }).eq('id', id);
    if (!error) {
      setAppointments(prev => prev.map(a => a.id === id ? { ...a, status } : a));
      toast({ title: `Appointment ${status}`, description: 'Status updated successfully.' });
    }
  };

  const today = new Date().toISOString().split('T')[0];
  const todayApts = appointments.filter(a => a.appointment_date === today);
  const upcomingApts = appointments.filter(a => a.appointment_date >= today && a.status !== 'cancelled');
  const totalPatients = new Set(appointments.map(a => a.patient?.full_name)).size;

  const stats = [
    { icon: Calendar, label: "Today's Appointments", value: todayApts.length, color: 'text-blue-500', bg: 'bg-blue-50' },
    { icon: Users, label: 'Total Patients', value: totalPatients, color: 'text-purple-500', bg: 'bg-purple-50' },
    { icon: Activity, label: 'Upcoming', value: upcomingApts.length, color: 'text-green-500', bg: 'bg-green-50' },
    { icon: FileText, label: 'Completed', value: appointments.filter(a => a.status === 'completed').length, color: 'text-orange-500', bg: 'bg-orange-50' },
  ];

  return (
    <DashboardLayout>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="mb-8">
          <h2 className="text-3xl font-bold font-display">
            Good {new Date().getHours() < 12 ? 'Morning' : 'Afternoon'}, Dr. {profile?.full_name?.split(' ').slice(-1)[0] || 'Doctor'}! 👋
          </h2>
          <p className="text-muted-foreground">Here's your practice overview for today.</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
              <Card className="card-hover border-0 shadow-float">
                <CardContent className="pt-5 pb-4">
                  <div className={`p-2.5 ${stat.bg} rounded-xl w-fit mb-3`}>
                    <stat.icon className={`w-5 h-5 ${stat.color}`} />
                  </div>
                  <p className="text-2xl font-bold font-display">{loading ? '—' : stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Appointments */}
        <Card className="border-0 shadow-float">
          <CardHeader>
            <CardTitle className="font-display">Patient Appointments</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="space-y-3">{[...Array(4)].map((_, i) => <div key={i} className="skeleton h-16 rounded-xl" />)}</div>
            ) : appointments.length === 0 ? (
              <div className="text-center py-12">
                <Calendar className="w-12 h-12 text-muted-foreground/40 mx-auto mb-3" />
                <p className="text-muted-foreground">No appointments yet</p>
              </div>
            ) : (
              <div className="space-y-3">
                {appointments.map((apt) => (
                  <div key={apt.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-muted/40 rounded-xl gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold text-sm">{apt.patient?.full_name?.charAt(0) || 'P'}</span>
                      </div>
                      <div>
                        <p className="font-semibold text-sm">{apt.patient?.full_name || 'Patient'}</p>
                        <p className="text-xs text-muted-foreground">{apt.reason}</p>
                        <div className="flex items-center gap-3 mt-0.5">
                          <span className="text-xs flex items-center gap-1 text-muted-foreground"><Calendar className="w-3 h-3" />{new Date(apt.appointment_date).toLocaleDateString()}</span>
                          <span className="text-xs flex items-center gap-1 text-muted-foreground"><Clock className="w-3 h-3" />{apt.appointment_time}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusColors[apt.status] || ''}`}>{apt.status}</span>
                      {apt.status === 'scheduled' && (
                        <>
                          <Button size="sm" className="h-7 text-xs bg-green-100 text-green-700 hover:bg-green-200 border-0" onClick={() => handleUpdateStatus(apt.id, 'confirmed')}>
                            <CheckCircle className="w-3 h-3 mr-1" /> Confirm
                          </Button>
                          <Button size="sm" className="h-7 text-xs bg-gray-100 text-gray-600 hover:bg-gray-200 border-0" onClick={() => handleUpdateStatus(apt.id, 'completed')}>
                            Complete
                          </Button>
                        </>
                      )}
                      {apt.status === 'confirmed' && (
                        <Button size="sm" className="h-7 text-xs bg-gray-100 text-gray-600 hover:bg-gray-200 border-0" onClick={() => handleUpdateStatus(apt.id, 'completed')}>
                          <CheckCircle className="w-3 h-3 mr-1" /> Complete
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </DashboardLayout>
  );
};

export default DoctorDashboard;
