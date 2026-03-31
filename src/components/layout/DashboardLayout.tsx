import { ReactNode, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart, Home, Calendar, FileText, Users, Settings, LogOut,
  Menu, X, Activity, ClipboardList, UserCog, Bell, ChevronRight,
  Shield, LayoutDashboard, BarChart3,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface DashboardLayoutProps {
  children: ReactNode;
}

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  const { profile, role, signOut } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const getMenuItems = () => {
    const base = [{ icon: Home, label: 'Dashboard', path: `/${role}` }];
    if (role === 'patient') return [
      ...base,
      { icon: Calendar, label: 'Appointments', path: '/patient/appointments' },
      { icon: FileText, label: 'Medical Records', path: '/patient/records' },
      { icon: Users, label: 'Find Doctors', path: '/patient/find-doctors' },
      { icon: Settings, label: 'Settings', path: '/patient/settings' },
    ];
    if (role === 'doctor') return [
      ...base,
      { icon: Calendar, label: 'Appointments', path: '/doctor/appointments' },
      { icon: ClipboardList, label: 'Patients', path: '/doctor/patients' },
      { icon: Activity, label: 'Schedule', path: '/doctor/schedule' },
      { icon: Settings, label: 'Settings', path: '/doctor/settings' },
    ];
    if (role === 'admin') return [
      ...base,
      { icon: Users, label: 'Users', path: '/admin/users' },
      { icon: UserCog, label: 'Doctors', path: '/admin/doctors' },
      { icon: Calendar, label: 'Appointments', path: '/admin/appointments' },
      { icon: BarChart3, label: 'Analytics', path: '/admin/analytics' },
      { icon: Settings, label: 'Settings', path: '/admin/settings' },
    ];
    return base;
  };

  const menuItems = getMenuItems();
  const initials = profile?.full_name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'U';

  const Sidebar = ({ mobile = false }: { mobile?: boolean }) => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center justify-between p-4 border-b border-border/50">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 gradient-primary rounded-xl flex items-center justify-center flex-shrink-0 shadow-primary-sm transition-transform duration-300 group-hover:scale-110">
            <Heart className="w-5 h-5 text-white" />
          </div>
          {(sidebarOpen || mobile) && (
            <span className="text-lg font-bold gradient-primary-text font-display whitespace-nowrap">MediCare</span>
          )}
        </Link>
        {!mobile && (
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-1.5 hover:bg-muted rounded-lg transition-colors"
          >
            <ChevronRight className={cn('w-4 h-4 transition-transform duration-300', sidebarOpen ? 'rotate-180' : '')} />
          </button>
        )}
      </div>

      {/* Role badge */}
      {(sidebarOpen || mobile) && (
        <div className="px-4 py-3">
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-primary/5 border border-primary/10">
            <Shield className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-semibold text-primary capitalize">{role} Portal</span>
          </div>
        </div>
      )}

      {/* Nav */}
      <nav className="flex-1 py-2 overflow-y-auto px-3">
        <ul className="space-y-1">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group',
                    isActive
                      ? 'gradient-primary text-white shadow-primary-sm'
                      : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                  )}
                >
                  <item.icon className={cn('w-5 h-5 flex-shrink-0', isActive ? 'text-white' : '')} />
                  {(sidebarOpen || mobile) && (
                    <span className="font-medium text-sm whitespace-nowrap">{item.label}</span>
                  )}
                  {isActive && (sidebarOpen || mobile) && (
                    <div className="ml-auto w-1.5 h-1.5 rounded-full bg-white" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* User */}
      <div className="p-4 border-t border-border/50">
        <div className={cn('flex items-center gap-3 mb-3', !(sidebarOpen || mobile) && 'justify-center')}>
          <div className="w-9 h-9 gradient-primary rounded-xl flex items-center justify-center flex-shrink-0 shadow-primary-sm">
            <span className="text-white font-bold text-xs">{initials}</span>
          </div>
          {(sidebarOpen || mobile) && (
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm truncate">{profile?.full_name || 'User'}</p>
              <p className="text-xs text-muted-foreground capitalize">{role}</p>
            </div>
          )}
        </div>
        <Button
          variant="ghost"
          className={cn(
            'w-full text-destructive hover:text-destructive hover:bg-destructive/10 text-sm h-9',
            !(sidebarOpen || mobile) ? 'justify-center px-2' : 'justify-start'
          )}
          onClick={handleSignOut}
        >
          <LogOut className="w-4 h-4 flex-shrink-0" />
          {(sidebarOpen || mobile) && <span className="ml-2">Sign Out</span>}
        </Button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-muted/20">
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          'hidden lg:flex fixed inset-y-0 left-0 z-40 bg-card border-r border-border/50 flex-col transition-all duration-300 shadow-sm',
          sidebarOpen ? 'w-64' : 'w-20'
        )}
      >
        <Sidebar />
      </aside>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/50 lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed inset-y-0 left-0 z-50 w-72 bg-card border-r shadow-2xl flex flex-col lg:hidden"
            >
              <Sidebar mobile />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className={cn('flex-1 flex flex-col min-w-0 transition-all duration-300', sidebarOpen ? 'lg:ml-64' : 'lg:ml-20')}>
        {/* Topbar */}
        <header className="sticky top-0 z-30 bg-card/80 backdrop-blur-md border-b border-border/50 shadow-sm">
          <div className="flex items-center justify-between px-4 md:px-6 py-3.5">
            <div className="flex items-center gap-3">
              <button
                className="lg:hidden p-2 hover:bg-muted rounded-lg transition-colors"
                onClick={() => setMobileOpen(true)}
              >
                <Menu className="w-5 h-5" />
              </button>
              <div>
                <h1 className="text-lg font-bold capitalize font-display">
                  {menuItems.find(m => m.path === location.pathname)?.label || `${role} Dashboard`}
                </h1>
                <p className="text-xs text-muted-foreground hidden sm:block">
                  {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="relative p-2 hover:bg-muted rounded-xl transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-destructive rounded-full" />
              </button>
              <div className="w-9 h-9 gradient-primary rounded-xl flex items-center justify-center shadow-primary-sm">
                <span className="text-white font-bold text-xs">{initials}</span>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="flex-1 p-4 md:p-6"
        >
          {children}
        </motion.div>
      </main>
    </div>
  );
};

export default DashboardLayout;
