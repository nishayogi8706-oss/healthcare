import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Heart, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/hooks/useAuth';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, role } = useAuth();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location]);

  const navLinks = [
    { label: 'Services', path: '/services' },
    { label: 'Doctors', path: '/doctors' },
    { label: 'About', path: '/about' },
  ];

  const dashboardPath = user ? `/${role || 'patient'}` : null;

  return (
    <>
      <nav
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          scrolled
            ? 'glass border-b border-black/[0.06] py-3 shadow-sm'
            : 'bg-transparent py-4'
        )}
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 gradient-primary rounded-xl flex items-center justify-center shadow-primary-sm transition-transform duration-300 group-hover:scale-105">
                <Heart className="w-4 h-4 text-white" />
              </div>
              <span className="text-base font-semibold text-[#1d1d1f] tracking-tight">
                MediCare
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={cn(
                    'px-4 py-2 rounded-full text-sm font-medium transition-all duration-200',
                    location.pathname === link.path
                      ? 'text-[hsl(211,100%,50%)] bg-[hsl(211,100%,50%,0.08)]'
                      : 'text-[#1d1d1f]/70 hover:text-[#1d1d1f] hover:bg-black/[0.04]'
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="hidden md:flex items-center gap-3">
              {user ? (
                <Button asChild size="sm" className="gradient-primary text-white shadow-primary-sm hover:shadow-primary transition-all rounded-full px-5">
                  <Link to={dashboardPath!}>Dashboard</Link>
                </Button>
              ) : (
                <>
                  <Button asChild variant="ghost" size="sm" className="font-medium text-[#1d1d1f] hover:bg-black/[0.05] rounded-full px-5">
                    <Link to="/login">Sign In</Link>
                  </Button>
                  <Button asChild size="sm" className="gradient-primary text-white shadow-primary-sm hover:shadow-primary transition-all rounded-full px-5">
                    <Link to="/register">Get Started</Link>
                  </Button>
                </>
              )}
            </div>

            {/* Mobile Hamburger */}
            <button
              className="md:hidden p-2 rounded-full hover:bg-black/[0.05] transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menu"
            >
              {mobileOpen ? <X className="w-5 h-5 text-[#1d1d1f]" /> : <Menu className="w-5 h-5 text-[#1d1d1f]" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={cn(
            'md:hidden overflow-hidden transition-all duration-300',
            mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          )}
        >
          <div className="max-w-6xl mx-auto px-6 py-4 space-y-1 glass border-t border-black/[0.06] mt-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="block px-4 py-3 rounded-xl text-sm font-medium text-[#1d1d1f]/70 hover:text-[#1d1d1f] hover:bg-black/[0.04] transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3 flex flex-col gap-2">
              {user ? (
                <Button asChild className="gradient-primary text-white w-full rounded-full">
                  <Link to={dashboardPath!}>Dashboard</Link>
                </Button>
              ) : (
                <>
                  <Button asChild variant="outline" className="w-full rounded-full border-black/10 text-[#1d1d1f]">
                    <Link to="/login">Sign In</Link>
                  </Button>
                  <Button asChild className="gradient-primary text-white w-full rounded-full">
                    <Link to="/register">Get Started</Link>
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
