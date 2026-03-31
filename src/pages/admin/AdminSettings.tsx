import { useAuth } from '@/hooks/useAuth';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Shield, Mail, User, Calendar, Lock } from 'lucide-react';

const AdminSettings = () => {
  const { profile } = useAuth();

  const infoItems = [
    { icon: User, label: 'Full Name', value: profile?.full_name || 'N/A' },
    { icon: Mail, label: 'Email', value: profile?.email || 'N/A' },
    { icon: Calendar, label: 'Member Since', value: profile?.created_at ? new Date(profile.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : 'N/A' },
  ];

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto">
        <div className="mb-6">
          <h2 className="text-3xl font-bold font-display">Admin Settings</h2>
          <p className="text-muted-foreground">Your administrator account information</p>
        </div>

        {/* Profile */}
        <Card className="border-0 shadow-float mb-6">
          <CardContent className="pt-6 flex items-center gap-4">
            <div className="w-20 h-20 gradient-primary rounded-2xl flex items-center justify-center shadow-primary flex-shrink-0">
              <span className="text-white font-bold text-2xl">{profile?.full_name?.charAt(0) || 'A'}</span>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-xl font-bold font-display">{profile?.full_name || 'Admin'}</h3>
                <Badge variant="destructive" className="text-xs gap-1"><Shield className="w-3 h-3" />Admin</Badge>
              </div>
              <p className="text-muted-foreground text-sm">{profile?.email}</p>
              <p className="text-sm text-primary font-medium mt-1">Full Platform Access</p>
            </div>
          </CardContent>
        </Card>

        {/* Info */}
        <Card className="border-0 shadow-float mb-6">
          <CardHeader><CardTitle className="font-display">Account Information</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            {infoItems.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-4 p-4 bg-muted/40 rounded-xl">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-medium">{label}</p>
                  <p className="font-semibold text-sm">{value}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Security */}
        <Card className="border-0 shadow-float">
          <CardHeader><CardTitle className="font-display flex items-center gap-2"><Lock className="w-5 h-5 text-primary" />Security</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-green-50 border border-green-100 rounded-xl">
              <div className="flex items-center gap-2 mb-1">
                <Shield className="w-4 h-4 text-green-600" />
                <p className="font-semibold text-sm text-green-800">Privileged Admin Account</p>
              </div>
              <p className="text-xs text-green-700">This account has full read/write access to all platform features, user data, and configuration settings. Handle with care.</p>
            </div>
            <div className="p-4 bg-muted/40 rounded-xl space-y-2">
              <p className="text-sm font-medium">Security Recommendations</p>
              <ul className="text-xs text-muted-foreground space-y-1 list-disc list-inside">
                <li>Use a strong, unique password for this account</li>
                <li>Enable multi-factor authentication when available</li>
                <li>Never share admin credentials</li>
                <li>Log out after each session</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default AdminSettings;
