import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { Stethoscope, User, FileText, DollarSign, Save, Mail, Shield } from 'lucide-react';

interface DoctorProfile {
  id: string;
  specialty: string;
  license_number: string | null;
  years_experience: number | null;
  bio: string | null;
  consultation_fee: number | null;
}

const DoctorSettings = () => {
  const { user, profile } = useAuth();
  const { toast } = useToast();
  const [doc, setDoc] = useState<DoctorProfile | null>(null);
  const [specialty, setSpecialty] = useState('');
  const [license, setLicense] = useState('');
  const [experience, setExperience] = useState('');
  const [bio, setBio] = useState('');
  const [fee, setFee] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetch = async () => {
      if (!user) return;
      const { data } = await supabase.from('doctors').select('*').eq('user_id', user.id).maybeSingle();
      if (data) {
        setDoc(data as DoctorProfile);
        setSpecialty(data.specialty || '');
        setLicense(data.license_number || '');
        setExperience(String(data.years_experience || ''));
        setBio(data.bio || '');
        setFee(String(data.consultation_fee || ''));
      }
    };
    fetch();
  }, [user]);

  const save = async () => {
    if (!doc) return;
    setSaving(true);
    const { error } = await supabase.from('doctors').update({
      specialty,
      license_number: license || null,
      years_experience: experience ? parseInt(experience) : null,
      bio: bio || null,
      consultation_fee: fee ? parseFloat(fee) : null,
    }).eq('id', doc.id);
    setSaving(false);
    if (error) toast({ variant: 'destructive', title: 'Save Failed', description: error.message });
    else toast({ title: 'Profile Updated ✅', description: 'Your doctor profile has been updated.' });
  };

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto">
        <div className="mb-6">
          <h2 className="text-3xl font-bold font-display">Doctor Settings</h2>
          <p className="text-muted-foreground">Manage your professional profile</p>
        </div>

        {/* Profile Header */}
        <Card className="border-0 shadow-float mb-6">
          <CardContent className="pt-6 flex items-center gap-4">
            <div className="w-20 h-20 gradient-primary rounded-2xl flex items-center justify-center shadow-primary flex-shrink-0">
              <span className="text-white font-bold text-2xl">{profile?.full_name?.charAt(0) || 'D'}</span>
            </div>
            <div>
              <h3 className="text-xl font-bold font-display">Dr. {profile?.full_name}</h3>
              <p className="text-primary font-medium text-sm">{specialty || 'Specialist'}</p>
              <p className="text-muted-foreground text-sm flex items-center gap-1.5 mt-1">
                <Mail className="w-4 h-4" /> {profile?.email}
              </p>
              <p className="text-sm text-green-600 flex items-center gap-1.5 mt-1">
                <Shield className="w-3.5 h-3.5" /> Board Certified Physician
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Form */}
        <Card className="border-0 shadow-float">
          <CardHeader><CardTitle className="font-display flex items-center gap-2"><Stethoscope className="w-5 h-5 text-primary" /> Professional Details</CardTitle></CardHeader>
          <CardContent className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="flex items-center gap-1.5"><Stethoscope className="w-4 h-4 text-muted-foreground" /> Specialty</Label>
                <Input value={specialty} onChange={(e) => setSpecialty(e.target.value)} placeholder="e.g. Cardiology" className="h-12" />
              </div>
              <div className="space-y-2">
                <Label className="flex items-center gap-1.5"><User className="w-4 h-4 text-muted-foreground" /> Years Experience</Label>
                <Input type="number" value={experience} onChange={(e) => setExperience(e.target.value)} placeholder="e.g. 10" className="h-12" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="flex items-center gap-1.5"><FileText className="w-4 h-4 text-muted-foreground" /> License Number</Label>
                <Input value={license} onChange={(e) => setLicense(e.target.value)} placeholder="e.g. MD-12345" className="h-12" />
              </div>
              <div className="space-y-2">
                <Label className="flex items-center gap-1.5"><DollarSign className="w-4 h-4 text-muted-foreground" /> Consultation Fee ($)</Label>
                <Input type="number" value={fee} onChange={(e) => setFee(e.target.value)} placeholder="e.g. 100" className="h-12" />
              </div>
            </div>
            <div className="space-y-2">
              <Label className="flex items-center gap-1.5"><FileText className="w-4 h-4 text-muted-foreground" /> Professional Bio</Label>
              <Textarea value={bio} onChange={(e) => setBio(e.target.value)} placeholder="Tell patients about your background and approach to care..." className="min-h-[120px] resize-none" />
            </div>
            <Button onClick={save} disabled={saving} className="w-full h-12 gradient-primary text-white font-semibold shadow-primary hover:shadow-primary-lg transition-all hover:-translate-y-0.5">
              {saving ? 'Saving...' : <><Save className="w-4 h-4 mr-2" />Save Profile</>}
            </Button>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default DoctorSettings;
