import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { Calendar, Clock, Plus, XCircle } from 'lucide-react';

interface Appointment {
  id: string;
  appointment_date: string;
  appointment_time: string;
  status: string;
  reason: string;
  notes: string;
  doctor: {
    id: string;
    specialty: string;
    profile: {
      full_name: string;
    };
  };
}

interface Doctor {
  id: string;
  specialty: string;
  profile: {
    full_name: string;
  };
}

const PatientAppointments = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);

  // Form state
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [reason, setReason] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchAppointments();
    fetchDoctors();
  }, [user]);

  const fetchAppointments = async () => {
    if (!user) return;

    const { data, error } = await supabase
      .from('appointments')
      .select(`
        id,
        appointment_date,
        appointment_time,
        status,
        reason,
        notes,
        doctor:doctors(
          id,
          specialty,
          profile:profiles!doctors_user_id_fkey(full_name)
        )
      `)
      .eq('patient_id', user.id)
      .order('appointment_date', { ascending: false });

    if (!error && data) {
      setAppointments(data as unknown as Appointment[]);
    }
    setLoading(false);
  };

  const fetchDoctors = async () => {
    const { data } = await supabase
      .from('doctors')
      .select(`
        id,
        specialty,
        profile:profiles!doctors_user_id_fkey(full_name)
      `)
      .eq('is_verified', true);

    if (data) {
      setDoctors(data as unknown as Doctor[]);
    }
  };

  const handleBookAppointment = async () => {
    if (!user || !selectedDoctor || !date || !time || !reason) {
      toast({
        variant: 'destructive',
        title: 'Missing Information',
        description: 'Please fill in all fields.',
      });
      return;
    }

    setSubmitting(true);

    const { error } = await supabase
      .from('appointments')
      .insert({
        patient_id: user.id,
        doctor_id: selectedDoctor,
        appointment_date: date,
        appointment_time: time,
        reason,
        status: 'scheduled',
      });

    if (error) {
      toast({
        variant: 'destructive',
        title: 'Booking Failed',
        description: error.message,
      });
    } else {
      toast({
        title: 'Appointment Booked!',
        description: 'Your appointment has been scheduled successfully.',
      });
      setDialogOpen(false);
      resetForm();
      fetchAppointments();
    }

    setSubmitting(false);
  };

  const handleCancelAppointment = async (id: string) => {
    const { error } = await supabase
      .from('appointments')
      .update({ status: 'cancelled' })
      .eq('id', id);

    if (!error) {
      toast({
        title: 'Appointment Cancelled',
        description: 'Your appointment has been cancelled.',
      });
      fetchAppointments();
    }
  };

  const resetForm = () => {
    setSelectedDoctor('');
    setDate('');
    setTime('');
    setReason('');
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'scheduled':
        return <Badge className="bg-primary">Scheduled</Badge>;
      case 'confirmed':
        return <Badge className="bg-success">Confirmed</Badge>;
      case 'completed':
        return <Badge variant="outline">Completed</Badge>;
      case 'cancelled':
        return <Badge variant="destructive">Cancelled</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const timeSlots = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '12:00', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00',
  ];

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold">My Appointments</h2>
          <p className="text-muted-foreground">Manage your healthcare appointments</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gradient-primary gap-2">
              <Plus className="w-4 h-4" />
              Book Appointment
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Book New Appointment</DialogTitle>
              <DialogDescription>
                Select a doctor and choose your preferred date and time.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Select Doctor</Label>
                <Select value={selectedDoctor} onValueChange={setSelectedDoctor}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a doctor" />
                  </SelectTrigger>
                  <SelectContent>
                    {doctors.map((doc) => (
                      <SelectItem key={doc.id} value={doc.id}>
                        {doc.profile?.full_name} - {doc.specialty}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Date</Label>
                  <Input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Time</Label>
                  <Select value={time} onValueChange={setTime}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select time" />
                    </SelectTrigger>
                    <SelectContent>
                      {timeSlots.map((slot) => (
                        <SelectItem key={slot} value={slot}>
                          {slot}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Reason for Visit</Label>
                <Textarea
                  placeholder="Describe your symptoms or reason for the appointment"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                />
              </div>

              <Button
                className="w-full gradient-primary"
                onClick={handleBookAppointment}
                disabled={submitting}
              >
                {submitting ? 'Booking...' : 'Confirm Booking'}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Appointments List */}
      <Card>
        <CardHeader>
          <CardTitle>All Appointments</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-12 text-muted-foreground">Loading...</div>
          ) : appointments.length === 0 ? (
            <div className="text-center py-12">
              <Calendar className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground mb-4">No appointments yet</p>
              <Button onClick={() => setDialogOpen(true)}>
                Book Your First Appointment
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {appointments.map((apt) => (
                <div
                  key={apt.id}
                  className="flex items-center justify-between p-4 bg-accent rounded-xl"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 gradient-primary rounded-xl flex items-center justify-center">
                      <Calendar className="w-7 h-7 text-primary-foreground" />
                    </div>
                    <div>
                      <p className="font-semibold">
                        Dr. {apt.doctor?.profile?.full_name || 'Unknown'}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {apt.doctor?.specialty} • {apt.reason}
                      </p>
                      <div className="flex items-center gap-4 mt-1">
                        <span className="text-sm flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {new Date(apt.appointment_date).toLocaleDateString()}
                        </span>
                        <span className="text-sm flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {apt.appointment_time}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    {getStatusBadge(apt.status)}
                    {apt.status === 'scheduled' && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-destructive hover:bg-destructive/10"
                        onClick={() => handleCancelAppointment(apt.id)}
                      >
                        <XCircle className="w-4 h-4" />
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

export default PatientAppointments;
