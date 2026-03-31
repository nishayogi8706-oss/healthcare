import { useEffect, useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { supabase } from '@/integrations/supabase/client';
import { Calendar, Clock } from 'lucide-react';

const statusColors: Record<string, string> = {
  scheduled: 'bg-blue-100 text-blue-700',
  confirmed: 'bg-green-100 text-green-700',
  completed: 'bg-gray-100 text-gray-600',
  cancelled: 'bg-red-100 text-red-600',
};

const AdminAppointments = () => {
  const [appointments, setAppointments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const fetch = async () => {
      const { data } = await supabase
        .from('appointments')
        .select(`*, patient:profiles!appointments_patient_id_fkey(full_name), doctor:doctors(specialty, profile:profiles!doctors_user_id_fkey(full_name))`)
        .order('appointment_date', { ascending: false });
      if (data) setAppointments(data);
      setLoading(false);
    };
    fetch();
  }, []);

  const filters = ['all', 'scheduled', 'confirmed', 'completed', 'cancelled'];
  const filtered = filter === 'all' ? appointments : appointments.filter(a => a.status === filter);

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h2 className="text-3xl font-bold font-display">All Appointments</h2>
        <p className="text-muted-foreground">Platform-wide appointment management</p>
      </div>

      <div className="flex gap-2 mb-6 overflow-x-auto">
        {filters.map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium capitalize transition-all ${filter === f ? 'gradient-primary text-white' : 'bg-muted text-muted-foreground hover:bg-muted/80'}`}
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
            <div className="text-center py-12"><Calendar className="w-12 h-12 text-muted-foreground/40 mx-auto mb-3" /><p className="text-muted-foreground">No appointments found</p></div>
          ) : (
            <div className="space-y-3">
              {filtered.map((apt) => (
                <div key={apt.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-muted/40 rounded-xl gap-3 hover:bg-muted/60 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                      <Calendar className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm">
                        {apt.patient?.full_name || 'Patient'} → Dr. {apt.doctor?.profile?.full_name || 'Doctor'}
                      </p>
                      <p className="text-xs text-muted-foreground">{apt.reason}</p>
                      <div className="flex gap-3 mt-0.5">
                        <span className="text-xs text-muted-foreground flex items-center gap-1"><Calendar className="w-3 h-3" />{new Date(apt.appointment_date).toLocaleDateString()}</span>
                        <span className="text-xs text-muted-foreground flex items-center gap-1"><Clock className="w-3 h-3" />{apt.appointment_time}</span>
                      </div>
                    </div>
                  </div>
                  <span className={`text-xs px-3 py-1 rounded-full font-medium ${statusColors[apt.status] || 'bg-muted text-muted-foreground'}`}>
                    {apt.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </DashboardLayout>
  );
};

export default AdminAppointments;
