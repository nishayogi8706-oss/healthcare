import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Heart, Mail, Lock, User, Eye, EyeOff, Stethoscope, UserCircle, ShieldCheck, CheckCircle, AlertCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

type AppRole = 'patient' | 'doctor';

const Register = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState<AppRole>('patient');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const { signUp } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      toast({ variant: 'destructive', title: 'Password Mismatch', description: 'Passwords do not match.' });
      return;
    }
    if (password.length < 6) {
      toast({ variant: 'destructive', title: 'Weak Password', description: 'Password must be at least 6 characters.' });
      return;
    }
    if (!fullName.trim()) {
      toast({ variant: 'destructive', title: 'Name Required', description: 'Please enter your full name.' });
      return;
    }
    setLoading(true);
    const { error } = await signUp(email, password, fullName, role);
    setLoading(false);

    if (error) {
      const msg = error.message?.toLowerCase() || '';

      if (msg.includes('already registered') || msg.includes('already been registered') || msg.includes('user already exists')) {
        toast({
          variant: 'destructive',
          title: 'Email Already Registered',
          description: 'This email is already in use. Please sign in instead, or use a different email address.',
        });
        return;
      }

      if (msg.includes('email not confirmed') || msg.includes('email confirmation')) {
        setEmailSent(true);
        return;
      }

      if (msg.includes('rate limit') || msg.includes('too many')) {
        toast({
          variant: 'destructive',
          title: 'Too Many Attempts',
          description: 'Please wait a few minutes before trying again.',
        });
        return;
      }

      toast({
        variant: 'destructive',
        title: 'Registration Failed',
        description: error.message,
      });
      return;
    }

    // Success — show confirmation screen
    setEmailSent(true);
  };

  // ── Email confirmation screen ──
  if (emailSent) {
    return (
      <div className="min-h-screen relative flex items-center justify-center p-4 overflow-hidden">
        <div className="absolute inset-0 gradient-primary" />
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', duration: 0.6 }}
          className="w-full max-w-md relative z-10"
        >
          <Card className="shadow-primary-lg border-0 overflow-hidden text-center">
            <div className="h-1.5 gradient-primary" />
            <CardContent className="pt-12 pb-10">
              <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-green-500" />
              </div>
              <h2 className="text-2xl font-bold mb-3 font-display">Almost There!</h2>
              <p className="text-muted-foreground mb-2">We sent a confirmation link to:</p>
              <p className="font-semibold text-primary mb-6">{email}</p>
              <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 mb-6 text-left">
                <div className="flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-blue-300">
                    Click the link in the email to activate your account, then come back and sign in. Check your spam folder if you don't see it within a minute.
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <Button asChild className="flex-1 gradient-primary text-white">
                  <Link to="/login">Go to Sign In</Link>
                </Button>
                <Button variant="outline" className="flex-1" onClick={() => { setEmailSent(false); setEmail(''); setPassword(''); setConfirmPassword(''); }}>
                  Use Different Email
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 overflow-hidden">
      <div className="absolute inset-0 gradient-primary" />
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-white/10 animate-morph" />
        <div className="absolute -bottom-40 -left-40 w-[400px] h-[400px] rounded-full bg-white/5 animate-morph" style={{ animationDelay: '4s' }} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
        className="w-full max-w-md relative z-10"
      >
        <Card className="shadow-primary-lg border-0 overflow-hidden">
          <div className="h-1.5 gradient-primary" />
          <CardHeader className="text-center pt-8 pb-2">
            <Link to="/" className="flex items-center justify-center gap-2 mb-4 group">
              <div className="w-14 h-14 gradient-primary rounded-2xl flex items-center justify-center shadow-primary transition-transform duration-300 group-hover:scale-110">
                <Heart className="w-7 h-7 text-white" />
              </div>
            </Link>
            <CardTitle className="text-2xl font-bold font-display">Create Account</CardTitle>
            <CardDescription className="text-base">Join MediCare Connect today — it's free</CardDescription>
          </CardHeader>

          <CardContent className="px-8 pb-8">
            <Tabs value={role} onValueChange={(v) => setRole(v as AppRole)} className="mb-6 mt-4">
              <TabsList className="grid w-full grid-cols-2 h-12">
                <TabsTrigger value="patient" className="gap-2 h-full">
                  <UserCircle className="w-4 h-4" /> Patient
                </TabsTrigger>
                <TabsTrigger value="doctor" className="gap-2 h-full">
                  <Stethoscope className="w-4 h-4" /> Doctor
                </TabsTrigger>
              </TabsList>
            </Tabs>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name</Label>
                <div className="relative">
                  <User className="absolute left-3.5 top-3.5 h-4 w-4 text-muted-foreground" />
                  <Input id="fullName" type="text" placeholder={role === 'doctor' ? 'Dr. Jane Smith' : 'Jane Smith'} value={fullName} onChange={(e) => setFullName(e.target.value)} className="pl-11 h-12" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-muted-foreground" />
                  <Input id="email" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} className="pl-11 h-12" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password <span className="text-muted-foreground text-xs">(min. 6 characters)</span></Label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-3.5 h-4 w-4 text-muted-foreground" />
                  <Input id="password" type={showPassword ? 'text' : 'password'} placeholder="Create a strong password" value={password} onChange={(e) => setPassword(e.target.value)} className="pl-11 pr-12 h-12" required />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3.5 top-3.5 text-muted-foreground hover:text-foreground transition-colors">
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-3.5 h-4 w-4 text-muted-foreground" />
                  <Input id="confirmPassword" type={showPassword ? 'text' : 'password'} placeholder="Repeat your password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="pl-11 h-12" required />
                </div>
              </div>

              <Button type="submit" className="w-full h-12 gradient-primary text-white font-semibold shadow-primary hover:shadow-primary-lg transition-all duration-300 hover:-translate-y-0.5 mt-2" disabled={loading}>
                {loading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Creating Account...
                  </div>
                ) : `Join as ${role === 'doctor' ? 'Doctor' : 'Patient'}`}
              </Button>
            </form>

            <div className="mt-5 flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <ShieldCheck className="w-4 h-4 text-green-500" />
              <span>HIPAA compliant · 256-bit encrypted · No credit card required</span>
            </div>

            <p className="text-center text-sm text-muted-foreground mt-4">
              Already have an account?{' '}
              <Link to="/login" className="text-primary hover:underline font-semibold">Sign in</Link>
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default Register;
