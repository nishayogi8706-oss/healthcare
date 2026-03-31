import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { Clock, Calendar, CheckCircle } from 'lucide-react';

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const DoctorSchedule = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [selectedDays, setSelectedDays] = useState<string[]>(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']);
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('17:00');
  const [saving, setSaving] = useState(false);
  const [doctorId, setDoctorId] = useState<string | null>(null);

  useEffect(() => {
    const fetch = async () => {
      if (!user) return;
      const { data } = await supabase
        .from('doctors')
        .select('id, available_days, available_hours_start, available_hours_end')
        .eq('user_id', user.id)
        .maybeSingle();
      if (data) {
        setDoctorId(data.id);
        if (data.available_days) setSelectedDays(data.available_days as string[]);
        if (data.available_hours_start) setStartTime(String(data.available_hours_start).slice(0, 5));
        if (data.available_hours_end) setEndTime(String(data.available_hours_end).slice(0, 5));
      }
    };
    fetch();
  }, [user]);

  const toggleDay = (day: string) => {
    setSelectedDays(prev => prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]);
  };

  const saveSchedule = async () => {
    if (!doctorId) return;
    setSaving(true);
    const { error } = await supabase
      .from('doctors')
      .update({ available_days: selectedDays, available_hours_start: startTime, available_hours_end: endTime })
      .eq('id', doctorId);
    setSaving(false);
    if (error) toast({ variant: 'destructive', title: 'Failed to save', description: error.message });
    else toast({ title: 'Schedule Saved ✅', description: 'Your availability has been updated.' });
  };

  return (
    <DashboardLayout>
      <div className="mb-6 max-w-2xl">
        <h2 className="text-3xl font-bold font-display">My Schedule</h2>
        <p className="text-muted-foreground">Set your availability for patient appointments</p>
      </div>

      <div className="max-w-2xl space-y-6">
        {/* Days */}
        <Card className="border-0 shadow-float">
          <CardHeader><CardTitle className="font-display flex items-center gap-2"><Calendar className="w-5 h-5 text-primary" /> Available Days</CardTitle></CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {days.map(day => {
                const selected = selectedDays.includes(day);
                return (
                  <button
                    key={day}
                    onClick={() => toggleDay(day)}
                    className={`relative p-3 rounded-xl text-sm font-medium border-2 transition-all duration-200 text-center ${selected ? 'border-primary gradient-primary text-white shadow-primary-sm' : 'border-border bg-muted/40 text-muted-foreground hover:border-primary/40'}`}
                  >
                    {selected && <CheckCircle className="w-4 h-4 absolute top-1.5 right-1.5" />}
                    <span>{day.slice(0, 3)}</span>
                  </button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Hours */}
        <Card className="border-0 shadow-float">
          <CardHeader><CardTitle className="font-display flex items-center gap-2"><Clock className="w-5 h-5 text-primary" /> Consultation Hours</CardTitle></CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">Start Time</label>
                <input
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="w-full h-12 px-3 border rounded-xl bg-background text-sm font-medium"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">End Time</label>
                <input
                  type="time"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className="w-full h-12 px-3 border rounded-xl bg-background text-sm font-medium"
                />
              </div>
            </div>
            <div className="mt-4 p-3 bg-primary/5 rounded-xl border border-primary/10">
              <p className="text-sm text-primary font-medium">
                Your availability: {selectedDays.length > 0 ? selectedDays.join(', ') : 'No days selected'} · {startTime} – {endTime}
              </p>
            </div>
          </CardContent>
        </Card>

        <Button onClick={saveSchedule} disabled={saving} className="w-full h-12 gradient-primary text-white font-semibold shadow-primary hover:shadow-primary-lg transition-all hover:-translate-y-0.5">
          {saving ? 'Saving...' : 'Save Schedule'}
        </Button>
      </div>
    </DashboardLayout>
  );
};

export default DoctorSchedule;
