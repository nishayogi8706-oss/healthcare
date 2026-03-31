import { useEffect, useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { supabase } from '@/integrations/supabase/client';
import { motion } from 'framer-motion';
import { TrendingUp, Users, Calendar, UserCheck, Activity, BarChart3 } from 'lucide-react';

const AdminAnalytics = () => {
  const [stats, setStats] = useState({ totalUsers: 0, totalDoctors: 0, totalAppointments: 0, verifiedDoctors: 0, completedApts: 0, cancelledApts: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      const [profiles, doctors, apts, verifiedDocs, completed, cancelled] = await Promise.all([
        supabase.from('profiles').select('*', { count: 'exact', head: true }),
        supabase.from('doctors').select('*', { count: 'exact', head: true }),
        supabase.from('appointments').select('*', { count: 'exact', head: true }),
        supabase.from('doctors').select('*', { count: 'exact', head: true }).eq('is_verified', true),
        supabase.from('appointments').select('*', { count: 'exact', head: true }).eq('status', 'completed'),
        supabase.from('appointments').select('*', { count: 'exact', head: true }).eq('status', 'cancelled'),
      ]);
      setStats({
        totalUsers: profiles.count || 0,
        totalDoctors: doctors.count || 0,
        totalAppointments: apts.count || 0,
        verifiedDoctors: verifiedDocs.count || 0,
        completedApts: completed.count || 0,
        cancelledApts: cancelled.count || 0,
      });
      setLoading(false);
    };
    fetch();
  }, []);

  const metrics = [
    { icon: Users, label: 'Total Users', value: stats.totalUsers, change: '+12%', color: 'text-blue-500', bg: 'bg-blue-50' },
    { icon: UserCheck, label: 'Verified Doctors', value: stats.verifiedDoctors, change: '+5%', color: 'text-green-500', bg: 'bg-green-50' },
    { icon: Calendar, label: 'Total Appointments', value: stats.totalAppointments, change: '+18%', color: 'text-purple-500', bg: 'bg-purple-50' },
    { icon: Activity, label: 'Completed', value: stats.completedApts, change: '+22%', color: 'text-teal-500', bg: 'bg-teal-50' },
    { icon: Users, label: 'Total Doctors', value: stats.totalDoctors, change: '', color: 'text-indigo-500', bg: 'bg-indigo-50' },
    { icon: BarChart3, label: 'Cancellation Rate', value: stats.totalAppointments > 0 ? `${Math.round((stats.cancelledApts / stats.totalAppointments) * 100)}%` : '0%', change: '', color: 'text-red-500', bg: 'bg-red-50' },
  ];

  const completionRate = stats.totalAppointments > 0
    ? Math.round((stats.completedApts / stats.totalAppointments) * 100)
    : 0;

  return (
    <DashboardLayout>
      <div className="mb-8">
        <h2 className="text-3xl font-bold font-display">Analytics</h2>
        <p className="text-muted-foreground">Platform performance overview</p>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {metrics.map((metric, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
            <Card className="card-hover border-0 shadow-float">
              <CardContent className="pt-5 pb-4">
                <div className="flex items-center justify-between mb-3">
                  <div className={`p-2.5 ${metric.bg} rounded-xl`}>
                    <metric.icon className={`w-5 h-5 ${metric.color}`} />
                  </div>
                  {metric.change && (
                    <div className="flex items-center gap-1 text-green-500 text-xs font-medium">
                      <TrendingUp className="w-3 h-3" />{metric.change}
                    </div>
                  )}
                </div>
                <p className="text-2xl font-bold font-display">{loading ? '—' : metric.value}</p>
                <p className="text-xs text-muted-foreground">{metric.label}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Completion Rate */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="border-0 shadow-float">
          <CardHeader><CardTitle className="font-display">Appointment Completion Rate</CardTitle></CardHeader>
          <CardContent>
            <div className="text-5xl font-bold gradient-primary-text mb-2 font-display">{loading ? '—' : `${completionRate}%`}</div>
            <p className="text-muted-foreground text-sm mb-6">{stats.completedApts} completed out of {stats.totalAppointments} total</p>
            <div className="h-4 bg-muted rounded-full overflow-hidden">
              <motion.div
                className="h-full gradient-primary rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${completionRate}%` }}
                transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-float">
          <CardHeader><CardTitle className="font-display">Doctor Verification Rate</CardTitle></CardHeader>
          <CardContent>
            <div className="text-5xl font-bold gradient-primary-text mb-2 font-display">
              {loading ? '—' : stats.totalDoctors > 0 ? `${Math.round((stats.verifiedDoctors / stats.totalDoctors) * 100)}%` : '0%'}
            </div>
            <p className="text-muted-foreground text-sm mb-6">{stats.verifiedDoctors} verified out of {stats.totalDoctors} doctors</p>
            <div className="h-4 bg-muted rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: stats.totalDoctors > 0 ? `${Math.round((stats.verifiedDoctors / stats.totalDoctors) * 100)}%` : '0%' }}
                transition={{ duration: 1.2, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default AdminAnalytics;
