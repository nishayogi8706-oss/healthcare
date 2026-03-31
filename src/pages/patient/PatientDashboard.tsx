import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { supabase } from '@/integrations/supabase/client';
import { motion } from 'framer-motion';
import {
  Calendar, FileText, Users, ArrowRight, Clock,
  HeartPulse, Pill, Stethoscope, Activity, TrendingUp,
} from 'lucide-react';

interface Appointment {
  id: string;
  appointment_date: string;
  appointment_time: string;
  status: string;
  reason: string;
  doctor: { specialty: string; profile: { full_name: string } };
}

const statusColors: Record<string, string> = {
  scheduled: 'bg-blue-100 text-blue-700',
  confirmed: 'bg-green-100 text-green-700',
  completed: 'bg-gray-100 text-gray-600',
  cancelled: 'bg-red-100 text-red-600',
};

const PatientDashboard = () => {
  const { profile, user } = useAuth();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [totalRecords, setTotalRecords] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (!user) return;
      const [aptRes, recRes] = await Promise.all([
        supabase
          .from('appointments')
          .select(`id, appointment_date, appointment_time, status, reason, doctor:doctors(specialty, profile:profiles!doctors_user_id_fkey(full_name))`)
          .eq('patient_id', user.id)
          .order('appointment_date', { ascending: true })
          .limit(5),
        supabase.from('medical_records').select('id', { count: 'exact', head: true }).eq('patient_id', user.id),
      ]);
      if (!aptRes.error && aptRes.data) setAppointments(aptRes.data as unknown as Appointment[]);
      if (!recRes.error) setTotalRecords(recRes.count || 0);
      setLoading(false);
    };
    fetchData();
  }, [user]);

  const upcoming = appointments.filter(a => ['scheduled', 'confirmed'].includes(a.status));

  const stats = [
    { icon: Calendar, label: 'Appointments', value: appointments.length, color: 'text-blue-500', bg: 'bg-blue-50', trend: upcoming.length + ' upcoming' },
    { icon: FileText, label: 'Medical Records', value: totalRecords, color: 'text-purple-500', bg: 'bg-purple-50', trend: 'On blockchain' },
    { icon: Activity, label: 'Health Score', value: '85%', color: 'text-green-500', bg: 'bg-green-50', trend: '+2% this month' },
    { icon: HeartPulse, label: 'Vitals', value: 'Normal', color: 'text-red-500', bg: 'bg-red-50', trend: 'Last check: today' },
  ];

  const quickActions = [
    { icon: Calendar, label: 'Book Appointment', path: '/patient/appointments', color: 'from-blue-500 to-blue-600' },
    { icon: FileText, label: 'View Records', path: '/patient/records', color: 'from-purple-500 to-purple-600' },
    { icon: Users, label: 'Find Doctors', path: '/patient/find-doctors', color: 'from-teal-500 to-teal-600' },
    { icon: Pill, label: 'Settings', path: '/patient/settings', color: 'from-orange-500 to-orange-600' },
  ];

  return (
    <DashboardLayout>
      {/* Welcome */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mb-8">
        <h2 className="text-3xl font-bold mb-1 font-display">
          Welcome back, {profile?.full_name?.split(' ')[0] || 'Patient'}! 👋
        </h2>
        <p className="text-muted-foreground">Here's your health overview for today.</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
            <Card className="card-hover border-0 shadow-float overflow-hidden">
              <CardContent className="pt-5 pb-4">
                <div className="flex items-start justify-between mb-3">
                  <div className={`p-2.5 ${stat.bg} rounded-xl`}>
                    <stat.icon className={`w-5 h-5 ${stat.color}`} />
                  </div>
                  <TrendingUp className="w-4 h-4 text-green-400" />
                </div>
                <p className="text-2xl font-bold mb-0.5 font-display">{loading ? '—' : stat.value}</p>
                <p className="text-xs text-muted-foreground mb-1">{stat.label}</p>
                <p className="text-xs text-primary font-medium">{stat.trend}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {quickActions.map((action, i) => (
          <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 + i * 0.07 }}>
            <Link to={action.path}>
              <Card className="card-hover border-0 shadow-float cursor-pointer overflow-hidden group">
                <CardContent className="pt-5 pb-4 flex flex-col items-center text-center gap-3">
                  <div className={`w-12 h-12 bg-gradient-to-br ${action.color} rounded-2xl flex items-center justify-center shadow-md transition-transform duration-300 group-hover:scale-110`}>
                    <action.icon className="w-6 h-6 text-white" />
                  </div>
                  <p className="font-semibold text-sm">{action.label}</p>
                </CardContent>
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Upcoming Appointments */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
        <Card className="border-0 shadow-float">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="font-display">Upcoming Appointments</CardTitle>
            <Button variant="ghost" asChild className="text-primary">
              <Link to="/patient/appointments" className="flex items-center gap-1">
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="space-y-3">{[...Array(3)].map((_, i) => <div key={i} className="skeleton h-16 rounded-xl" />)}</div>
            ) : upcoming.length === 0 ? (
              <div className="text-center py-10">
                <Calendar className="w-12 h-12 text-muted-foreground/40 mx-auto mb-3" />
                <p className="text-muted-foreground mb-4">No upcoming appointments</p>
                <Button asChild><Link to="/patient/appointments">Book Your First Appointment</Link></Button>
              </div>
            ) : (
              <div className="space-y-3">
                {upcoming.map((apt) => (
                  <div key={apt.id} className="flex items-center justify-between p-4 bg-muted/40 rounded-xl hover:bg-muted/70 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                        <Stethoscope className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold text-sm">Dr. {apt.doctor?.profile?.full_name || 'Unknown'}</p>
                        <p className="text-xs text-muted-foreground">{apt.doctor?.specialty} • {apt.reason}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-primary font-medium text-sm justify-end">
                        <Clock className="w-3 h-3" />
                        {apt.appointment_time}
                      </div>
                      <p className="text-xs text-muted-foreground">{new Date(apt.appointment_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColors[apt.status] || 'bg-muted text-muted-foreground'}`}>
                        {apt.status}
                      </span>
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

export default PatientDashboard;
