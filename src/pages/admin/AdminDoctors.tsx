import { useEffect, useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { CheckCircle, Shield, UserX, Stethoscope } from 'lucide-react';

const AdminDoctors = () => {
  const [doctors, setDoctors] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetch = async () => {
      const { data } = await supabase
        .from('doctors')
        .select('*, profile:profiles!doctors_user_id_fkey(full_name, email)');
      if (data) setDoctors(data);
      setLoading(false);
    };
    fetch();
  }, []);

  const handleVerify = async (id: string, verify: boolean) => {
    const { error } = await supabase.from('doctors').update({ is_verified: verify }).eq('id', id);
    if (!error) {
      setDoctors(prev => prev.map(d => d.id === id ? { ...d, is_verified: verify } : d));
      toast({ title: verify ? 'Doctor verified ✅' : 'Verification revoked', description: 'Doctor status updated.' });
    }
  };

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h2 className="text-3xl font-bold font-display">Doctor Management</h2>
        <p className="text-muted-foreground">{doctors.length} registered doctors · {doctors.filter(d => !d.is_verified).length} pending verification</p>
      </div>
      <Card className="border-0 shadow-float">
        <CardHeader><CardTitle className="font-display">All Doctors</CardTitle></CardHeader>
        <CardContent>
          {loading ? (
            <div className="space-y-3">{[...Array(5)].map((_, i) => <div key={i} className="skeleton h-16 rounded-xl" />)}</div>
          ) : doctors.length === 0 ? (
            <div className="text-center py-12"><Stethoscope className="w-12 h-12 text-muted-foreground/40 mx-auto mb-3" /><p className="text-muted-foreground">No doctors registered</p></div>
          ) : (
            <div className="space-y-3">
              {doctors.map((doc) => (
                <div key={doc.id} className={`flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl gap-3 ${doc.is_verified ? 'bg-muted/40' : 'bg-orange-50 border border-orange-100'}`}>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-bold">{doc.profile?.full_name?.charAt(0) || 'D'}</span>
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-sm">Dr. {doc.profile?.full_name || 'Unknown'}</p>
                        {doc.is_verified
                          ? <Badge className="bg-green-100 text-green-700 border-0 text-xs"><CheckCircle className="w-3 h-3 mr-1" />Verified</Badge>
                          : <Badge className="bg-orange-100 text-orange-700 border-0 text-xs">Pending</Badge>}
                      </div>
                      <p className="text-xs text-muted-foreground">{doc.specialty} · License: {doc.license_number || 'N/A'}</p>
                      <p className="text-xs text-muted-foreground">{doc.profile?.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {!doc.is_verified ? (
                      <Button size="sm" className="gradient-primary text-white h-8 text-xs" onClick={() => handleVerify(doc.id, true)}>
                        <Shield className="w-3 h-3 mr-1" /> Verify
                      </Button>
                    ) : (
                      <Button size="sm" variant="outline" className="h-8 text-xs text-red-500 border-red-200 hover:bg-red-50" onClick={() => handleVerify(doc.id, false)}>
                        <UserX className="w-3 h-3 mr-1" /> Revoke
                      </Button>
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

export default AdminDoctors;
