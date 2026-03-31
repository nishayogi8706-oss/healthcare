import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { motion } from 'framer-motion';
import {
  Users, UserCheck, Calendar, Activity, TrendingUp, ArrowUpRight, Shield, Clock,
} from 'lucide-react';

interface UserRow {
  id: string;
  full_name: string;
  email: string;
  created_at: string;
  role?: string;
}

const AdminDashboard = () => {
  const { profile } = useAuth();
  const [users, setUsers] = useState<UserRow[]>([]);
  const [doctors, setDoctors] = useState<any[]>([]);
  const [appointments, setAppointments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const [profilesRes, doctorsRes, aptRes] = await Promise.all([
        supabase.from('profiles').select('*').order('created_at', { ascending: false }).limit(10),
        supabase.from('doctors').select('*, profile:profiles!doctors_user_id_fkey(*)').limit(20),
        supabase.from('appointments').select('*').limit(50),
      ]);
      if (profilesRes.data) {
        const withRoles = await Promise.all(
          profilesRes.data.map(async (p) => {
            const { data: r } = await supabase.from('user_roles').select('role').eq('user_id', p.user_id).maybeSingle();
            return { ...p, role: r?.role || 'patient' };
          })
        );
        setUsers(withRoles);
      }
      if (doctorsRes.data) setDoctors(doctorsRes.data);
      if (aptRes.data) setAppointments(aptRes.data);
      setLoading(false);
    };
    fetchData();
  }, []);

  const handleVerifyDoctor = async (doctorId: string) => {
    await supabase.from('doctors').update({ is_verified: true }).eq('id', doctorId);
    setDoctors(prev => prev.map(d => d.id === doctorId ? { ...d, is_verified: true } : d));
  };

  const stats = [
    { icon: Users, label: 'Total Users', value: users.length, change: '+12%', color: 'text-blue-500', bg: 'bg-blue-50' },
    { icon: UserCheck, label: 'Doctors', value: doctors.length, change: '+5%', color: 'text-purple-500', bg: 'bg-purple-50' },
    { icon: Calendar, label: 'Appointments', value: appointments.length, change: '+18%', color: 'text-green-500', bg: 'bg-green-50' },
    { icon: Activity, label: 'Unverified', value: doctors.filter(d => !d.is_verified).length, change: '', color: 'text-orange-500', bg: 'bg-orange-50' },
  ];

  const getRoleBadge = (role: string) => {
    if (role === 'admin') return <Badge variant="destructive" className="text-xs">Admin</Badge>;
    if (role === 'doctor') return <Badge className="bg-primary/10 text-primary border-0 text-xs">Doctor</Badge>;
    return <Badge variant="outline" className="text-xs text-muted-foreground">Patient</Badge>;
  };

  return (
    <DashboardLayout>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        {/* Header */}
        <div className="mb-8 flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Shield className="w-5 h-5 text-primary" />
              <Badge variant="outline" className="text-primary border-primary text-xs">Administrator</Badge>
            </div>
            <h2 className="text-3xl font-bold font-display">Welcome, {profile?.full_name || 'Admin'}! 👋</h2>
            <p className="text-muted-foreground">Platform overview and management</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
              <Card className="card-hover border-0 shadow-float">
                <CardContent className="pt-5 pb-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className={`p-2.5 ${stat.bg} rounded-xl`}>
                      <stat.icon className={`w-5 h-5 ${stat.color}`} />
                    </div>
                    {stat.change && (
                      <div className="flex items-center gap-1 text-green-500 text-xs font-medium">
                        <TrendingUp className="w-3 h-3" />{stat.change}
                      </div>
                    )}
                  </div>
                  <p className="text-2xl font-bold font-display">{loading ? '—' : stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Recent Users */}
          <Card className="lg:col-span-2 border-0 shadow-float">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="font-display">Recent Users</CardTitle>
              <Button variant="ghost" size="sm" className="text-primary gap-1">View All <ArrowUpRight className="w-4 h-4" /></Button>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="space-y-3">{[...Array(5)].map((_, i) => <div key={i} className="skeleton h-12 rounded-xl" />)}</div>
              ) : (
                <div className="space-y-2">
                  {users.slice(0, 6).map((user) => (
                    <div key={user.id} className="flex items-center justify-between p-3 bg-muted/40 rounded-xl hover:bg-muted/60 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                          <span className="text-white font-bold text-sm">{user.full_name?.charAt(0) || 'U'}</span>
                        </div>
                        <div>
                          <p className="font-medium text-sm">{user.full_name}</p>
                          <p className="text-xs text-muted-foreground">{user.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {getRoleBadge(user.role || 'patient')}
                        <span className="text-xs text-muted-foreground">{new Date(user.created_at).toLocaleDateString()}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card className="border-0 shadow-float">
            <CardHeader><CardTitle className="font-display">Recent Appointments</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              {appointments.slice(0, 5).map((apt, i) => (
                <div key={apt.id || i} className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Appointment scheduled</p>
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {new Date(apt.created_at).toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
              {appointments.length === 0 && <p className="text-muted-foreground text-sm text-center py-4">No recent activity</p>}
            </CardContent>
          </Card>
        </div>

        {/* Doctor Verification */}
        <Card className="mt-6 border-0 shadow-float">
          <CardHeader><CardTitle className="font-display">Doctor Verification Queue</CardTitle></CardHeader>
          <CardContent>
            {doctors.filter(d => !d.is_verified).length === 0 ? (
              <div className="text-center py-6 text-muted-foreground">
                <UserCheck className="w-10 h-10 mx-auto mb-2 text-green-500" />
                <p>All doctors are verified ✓</p>
              </div>
            ) : (
              <div className="space-y-3">
                {doctors.filter(d => !d.is_verified).map((doctor) => (
                  <div key={doctor.id} className="flex items-center justify-between p-4 bg-orange-50 border border-orange-100 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center">
                        <span className="text-white font-bold">{doctor.profile?.full_name?.charAt(0) || 'D'}</span>
                      </div>
                      <div>
                        <p className="font-semibold">Dr. {doctor.profile?.full_name || 'Unknown'}</p>
                        <p className="text-sm text-muted-foreground">{doctor.specialty}</p>
                      </div>
                    </div>
                    <Button onClick={() => handleVerifyDoctor(doctor.id)} className="gradient-primary text-white" size="sm">
                      Verify
                    </Button>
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

export default AdminDashboard;
