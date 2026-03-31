import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';
import { User, Mail, Phone, MapPin, Calendar, Save, Shield } from 'lucide-react';

const Settings = () => {
  const { user, profile, refreshProfile } = useAuth();
  const { toast } = useToast();
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [dob, setDob] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!profile) return;
    setFullName(profile.full_name || '');
    setPhone(profile.phone || '');
    setAddress(profile.address || '');
    setDob(profile.date_of_birth || '');
  }, [profile]);

  const updateProfile = async () => {
    if (!user) return;
    setLoading(true);
    const { error } = await supabase
      .from('profiles')
      .update({ full_name: fullName, phone, address, date_of_birth: dob || null, updated_at: new Date().toISOString() })
      .eq('user_id', user.id);
    setLoading(false);
    if (error) {
      toast({ variant: 'destructive', title: 'Update Failed', description: error.message });
    } else {
      await refreshProfile();
      toast({ title: 'Profile Updated ✅', description: 'Your information has been saved.' });
    }
  };

  const fields = [
    { label: 'Full Name', icon: User, value: fullName, setter: setFullName, type: 'text', placeholder: 'Your full name' },
    { label: 'Phone Number', icon: Phone, value: phone, setter: setPhone, type: 'tel', placeholder: '+1 (555) 000-0000' },
    { label: 'Address', icon: MapPin, value: address, setter: setAddress, type: 'text', placeholder: 'Your address' },
    { label: 'Date of Birth', icon: Calendar, value: dob, setter: setDob, type: 'date', placeholder: '' },
  ];

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="mb-6">
            <h2 className="text-3xl font-bold font-display">Profile Settings</h2>
            <p className="text-muted-foreground">Manage your personal information</p>
          </div>

          {/* Avatar + Info */}
          <Card className="border-0 shadow-float mb-6">
            <CardContent className="pt-6 flex items-center gap-4">
              <div className="w-20 h-20 gradient-primary rounded-2xl flex items-center justify-center shadow-primary flex-shrink-0">
                <span className="text-white font-bold text-2xl">
                  {profile?.full_name?.charAt(0) || 'U'}
                </span>
              </div>
              <div>
                <h3 className="text-xl font-bold font-display">{profile?.full_name || 'Patient'}</h3>
                <p className="text-muted-foreground flex items-center gap-1.5 mt-1">
                  <Mail className="w-4 h-4" /> {profile?.email}
                </p>
                <div className="flex items-center gap-1.5 mt-1 text-sm text-green-600">
                  <Shield className="w-3.5 h-3.5" /> HIPAA Protected Account
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Form */}
          <Card className="border-0 shadow-float">
            <CardHeader>
              <CardTitle className="font-display">Personal Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              {fields.map(({ label, icon: Icon, value, setter, type, placeholder }) => (
                <div key={label} className="space-y-2">
                  <Label className="flex items-center gap-1.5 text-sm font-medium">
                    <Icon className="w-4 h-4 text-muted-foreground" /> {label}
                  </Label>
                  <Input
                    type={type}
                    placeholder={placeholder}
                    value={value}
                    onChange={(e) => setter(e.target.value)}
                    className="h-12"
                  />
                </div>
              ))}

              <div className="space-y-2">
                <Label className="flex items-center gap-1.5 text-sm font-medium">
                  <Mail className="w-4 h-4 text-muted-foreground" /> Email Address
                </Label>
                <Input value={profile?.email || ''} disabled className="h-12 opacity-60 cursor-not-allowed" />
                <p className="text-xs text-muted-foreground">Email cannot be changed here</p>
              </div>

              <Button
                onClick={updateProfile}
                disabled={loading}
                className="w-full h-12 gradient-primary text-white font-semibold shadow-primary hover:shadow-primary-lg transition-all hover:-translate-y-0.5"
              >
                {loading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Saving...
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Save className="w-4 h-4" /> Save Changes
                  </div>
                )}
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </DashboardLayout>
  );
};

export default Settings;
