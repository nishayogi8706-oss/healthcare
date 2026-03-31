import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';
import { Calendar, Clock, Stethoscope, CheckCircle, ArrowLeft } from 'lucide-react';

interface DoctorInfo {
  id: string;
  specialty: string;
  years_experience: number | null;
  consultation_fee: number | null;
  bio: string | null;
  profile: { full_name: string; email: string } | null;
}

const timeSlots = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '12:00', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00',
];

const BookAppointment = () => {
  const { doctorId } = useParams<{ doctorId: string }>();
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const [doctor, setDoctor] = useState<DoctorInfo | null>(null);
  const [loadingDoctor, setLoadingDoctor] = useState(true);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [reason, setReason] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [booked, setBooked] = useState(false);

  useEffect(() => {
    if (!doctorId) return;
    const fetchDoctor = async () => {
      const { data } = await supabase
        .from('doctors')
        .select('id, specialty, years_experience, consultation_fee, bio, profile:profiles!doctors_user_id_fkey(full_name, email)')
        .eq('id', doctorId)
        .maybeSingle();
      if (data) setDoctor(data as unknown as DoctorInfo);
      setLoadingDoctor(false);
    };
    fetchDoctor();
  }, [doctorId]);

  const handleBook = async () => {
    if (!user || !doctorId || !date || !time || !reason) {
      toast({ variant: 'destructive', title: 'Missing Information', description: 'Please fill in all fields.' });
      return;
    }
    setSubmitting(true);
    const { error } = await supabase.from('appointments').insert({
      patient_id: user.id,
      doctor_id: doctorId,
      appointment_date: date,
      appointment_time: time,
      reason,
      status: 'scheduled',
    });
    setSubmitting(false);
    if (error) {
      toast({ variant: 'destructive', title: 'Booking Failed', description: error.message });
    } else {
      setBooked(true);
      toast({ title: 'Appointment Booked! 🎉', description: 'Your appointment has been scheduled.' });
    }
  };

  if (booked) {
    return (
      <DashboardLayout>
        <div className="max-w-lg mx-auto">
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', duration: 0.6 }}>
            <Card className="border-0 shadow-float text-center">
              <CardContent className="pt-12 pb-10">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-10 h-10 text-green-500" />
                </div>
                <h2 className="text-2xl font-bold mb-2 font-display">Appointment Booked!</h2>
                <p className="text-muted-foreground mb-2">
                  With <strong>Dr. {doctor?.profile?.full_name}</strong>
                </p>
                <p className="text-muted-foreground mb-6">
                  {new Date(date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })} at {time}
                </p>
                <div className="flex gap-3 justify-center">
                  <Button onClick={() => navigate('/patient/appointments')} className="gradient-primary text-white">
                    View Appointments
                  </Button>
                  <Button variant="outline" onClick={() => navigate('/patient')}>
                    Dashboard
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto">
        <Button variant="ghost" onClick={() => navigate(-1)} className="mb-4 -ml-2 gap-1 text-muted-foreground">
          <ArrowLeft className="w-4 h-4" /> Back
        </Button>

        {/* Doctor Info Card */}
        {doctor && !loadingDoctor && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Card className="border-0 shadow-float mb-6 overflow-hidden">
              <div className="h-1 gradient-primary" />
              <CardContent className="pt-5 flex items-start gap-4">
                <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center flex-shrink-0 shadow-primary">
                  <span className="text-white font-bold text-xl">{doctor.profile?.full_name?.charAt(0) || 'D'}</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold font-display">Dr. {doctor.profile?.full_name}</h3>
                  <p className="text-primary font-medium text-sm">{doctor.specialty}</p>
                  {doctor.bio && <p className="text-muted-foreground text-sm mt-1">{doctor.bio}</p>}
                  <div className="flex gap-4 mt-2 text-sm text-muted-foreground">
                    {doctor.years_experience && <span>{doctor.years_experience}+ years experience</span>}
                    {doctor.consultation_fee && <span>Fee: ${doctor.consultation_fee}</span>}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Booking Form */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card className="border-0 shadow-float">
            <CardHeader>
              <CardTitle className="font-display">Book Appointment</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> Date</Label>
                  <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} min={new Date().toISOString().split('T')[0]} className="h-12" />
                </div>
                <div className="space-y-2">
                  <Label className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> Time</Label>
                  <Select value={time} onValueChange={setTime}>
                    <SelectTrigger className="h-12"><SelectValue placeholder="Select time" /></SelectTrigger>
                    <SelectContent>
                      {timeSlots.map((slot) => <SelectItem key={slot} value={slot}>{slot}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-1.5"><Stethoscope className="w-4 h-4" /> Reason for Visit</Label>
                <Textarea
                  placeholder="Describe your symptoms or reason for the appointment..."
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="min-h-[100px] resize-none"
                />
              </div>

              <Button className="w-full h-12 gradient-primary text-white font-semibold shadow-primary hover:shadow-primary-lg transition-all hover:-translate-y-0.5" onClick={handleBook} disabled={submitting || !date || !time || !reason}>
                {submitting ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Booking...
                  </div>
                ) : 'Confirm Appointment'}
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </DashboardLayout>
  );
};

export default BookAppointment;
