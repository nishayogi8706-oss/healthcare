import { useEffect, useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { supabase } from '@/integrations/supabase/client';
import { Search, Users } from 'lucide-react';

interface UserRow {
  id: string;
  user_id: string;
  full_name: string;
  email: string;
  created_at: string;
  role?: string;
}

const AdminUsers = () => {
  const [users, setUsers] = useState<UserRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetch = async () => {
      const { data } = await supabase.from('profiles').select('*').order('created_at', { ascending: false });
      if (data) {
        const withRoles = await Promise.all(
          data.map(async (p) => {
            const { data: r } = await supabase.from('user_roles').select('role').eq('user_id', p.user_id).maybeSingle();
            return { ...p, role: r?.role || 'patient' };
          })
        );
        setUsers(withRoles);
      }
      setLoading(false);
    };
    fetch();
  }, []);

  const filtered = users.filter(u =>
    u.full_name?.toLowerCase().includes(search.toLowerCase()) ||
    u.email?.toLowerCase().includes(search.toLowerCase())
  );

  const getRoleBadge = (role: string) => {
    if (role === 'admin') return <Badge variant="destructive" className="text-xs">Admin</Badge>;
    if (role === 'doctor') return <Badge className="bg-primary/10 text-primary border-0 text-xs">Doctor</Badge>;
    return <Badge variant="outline" className="text-xs">Patient</Badge>;
  };

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h2 className="text-3xl font-bold font-display">User Management</h2>
        <p className="text-muted-foreground">{users.length} registered users</p>
      </div>
      <div className="relative mb-6 max-w-md">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input placeholder="Search users..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-11 h-12" />
      </div>
      <Card className="border-0 shadow-float">
        <CardHeader><CardTitle className="font-display">All Users</CardTitle></CardHeader>
        <CardContent>
          {loading ? (
            <div className="space-y-3">{[...Array(6)].map((_, i) => <div key={i} className="skeleton h-14 rounded-xl" />)}</div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-12"><Users className="w-12 h-12 text-muted-foreground/40 mx-auto mb-2" /><p className="text-muted-foreground">No users found</p></div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 text-sm font-semibold">User</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold">Role</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold">Joined</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((user) => (
                    <tr key={user.id} className="border-b hover:bg-muted/30 transition-colors">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                            <span className="text-white font-bold text-sm">{user.full_name?.charAt(0) || 'U'}</span>
                          </div>
                          <div>
                            <p className="font-medium text-sm">{user.full_name}</p>
                            <p className="text-xs text-muted-foreground">{user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4">{getRoleBadge(user.role || 'patient')}</td>
                      <td className="py-3 px-4 text-sm text-muted-foreground">{new Date(user.created_at).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </DashboardLayout>
  );
};

export default AdminUsers;
