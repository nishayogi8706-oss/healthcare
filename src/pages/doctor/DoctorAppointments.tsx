import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { Calendar, Clock, CheckCircle, Users } from 'lucide-react';

interface Appointment {
  id: string;
  appointment_date: string;
  appointment_time: string;
  status: string;
  reason: string;
  patient: { full_name: string } | null;
}

const statusColors: Record<string, string> = {
  scheduled: 'bg-blue-100 text-blue-700',
  confirmed: 'bg-green-100 text-green-700',
  completed: 'bg-gray-100 text-gray-600',
  cancelled: 'bg-red-100 text-red-600',
};

const DoctorAppointments = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const fetchData = async () => {
      if (!user) return;
      const { data: docData } = await supabase.from('doctors').select('id').eq('user_id', user.id).maybeSingle();
      if (!docData) { setLoading(false); return; }
      const { data: apts } = await supabase
        .from('appointments')
        .select(`id, appointment_date, appointment_time, status, reason, patient:profiles!appointments_patient_id_fkey(full_name)`)
        .eq('doctor_id', docData.id)
        .order('appointment_date', { ascending: false });
      if (apts) setAppointments(apts as unknown as Appointment[]);
      setLoading(false);
    };
    fetchData();
  }, [user]);

  const handleUpdate = async (id: string, status: string) => {
    const { error } = await supabase.from('appointments').update({ status }).eq('id', id);
    if (!error) {
      setAppointments(prev => prev.map(a => a.id === id ? { ...a, status } : a));
      toast({ title: 'Status updated' });
    }
  };

  const filters = ['all', 'scheduled', 'confirmed', 'completed', 'cancelled'];
  const filtered = filter === 'all' ? appointments : appointments.filter(a => a.status === filter);

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h2 className="text-3xl font-bold font-display">My Appointments</h2>
        <p className="text-muted-foreground">Manage all your patient appointments</p>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto">
        {filters.map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium capitalize transition-all ${filter === f ? 'gradient-primary text-white shadow-primary-sm' : 'bg-muted text-muted-foreground hover:bg-muted/80'}`}
          >
            {f === 'all' ? `All (${appointments.length})` : `${f} (${appointments.filter(a => a.status === f).length})`}
          </button>
        ))}
      </div>

      <Card className="border-0 shadow-float">
        <CardContent className="pt-4">
          {loading ? (
            <div className="space-y-3">{[...Array(5)].map((_, i) => <div key={i} className="skeleton h-16 rounded-xl" />)}</div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-12">
              <Calendar className="w-12 h-12 text-muted-foreground/40 mx-auto mb-3" />
              <p className="text-muted-foreground">No appointments in this category</p>
            </div>
          ) : (
            <div className="space-y-3">
              {filtered.map((apt) => (
                <div key={apt.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-muted/40 rounded-xl gap-3 hover:bg-muted/60 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center">
                      <span className="text-white font-bold text-xs">{apt.patient?.full_name?.charAt(0) || 'P'}</span>
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{apt.patient?.full_name || 'Patient'}</p>
                      <p className="text-xs text-muted-foreground">{apt.reason}</p>
                      <div className="flex gap-3 mt-0.5">
                        <span className="text-xs text-muted-foreground flex items-center gap-1"><Calendar className="w-3 h-3" />{new Date(apt.appointment_date).toLocaleDateString()}</span>
                        <span className="text-xs text-muted-foreground flex items-center gap-1"><Clock className="w-3 h-3" />{apt.appointment_time}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusColors[apt.status] || ''}`}>{apt.status}</span>
                    {apt.status === 'scheduled' && (
                      <>
                        <Button size="sm" className="h-7 text-xs bg-green-100 text-green-700 hover:bg-green-200 border-0" onClick={() => handleUpdate(apt.id, 'confirmed')}><CheckCircle className="w-3 h-3 mr-1" />Confirm</Button>
                        <Button size="sm" className="h-7 text-xs bg-muted text-muted-foreground hover:bg-muted/80 border-0" onClick={() => handleUpdate(apt.id, 'cancelled')}>Cancel</Button>
                      </>
                    )}
                    {apt.status === 'confirmed' && (
                      <Button size="sm" className="h-7 text-xs bg-gray-100 text-gray-600 hover:bg-gray-200 border-0" onClick={() => handleUpdate(apt.id, 'completed')}>Mark Complete</Button>
                    )}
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

export default DoctorAppointments;
