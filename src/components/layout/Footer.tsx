import { Link } from 'react-router-dom';
import { Heart, Mail, Phone, MapPin, Twitter, Linkedin, Github, Instagram } from 'lucide-react';

const Footer = () => {
  const year = new Date().getFullYear();

  const links = {
    Platform: [
      { label: 'Services', href: '/services' },
      { label: 'Find Doctors', href: '/doctors' },
      { label: 'About Us', href: '/about' },
    ],
    Patients: [
      { label: 'Book Appointment', href: '/register' },
      { label: 'Medical Records', href: '/register' },
      { label: 'Patient Portal', href: '/login' },
    ],
    Doctors: [
      { label: 'Join as Doctor', href: '/register' },
      { label: 'Doctor Portal', href: '/login' },
      { label: 'Verification', href: '/register' },
    ],
  };

  const social = [
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Github, href: '#', label: 'GitHub' },
  ];

  return (
    <footer className="bg-[#f5f5f7] border-t border-black/[0.06]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Main Footer Content */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-5">
            <Link to="/" className="flex items-center gap-2.5 group w-fit">
              <div className="w-9 h-9 gradient-primary rounded-xl flex items-center justify-center shadow-primary-sm transition-transform duration-300 group-hover:scale-105">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <span className="text-base font-semibold text-[#1d1d1f]">MediCare Connect</span>
            </Link>
            <p className="text-[#6e6e73] text-sm leading-relaxed max-w-xs">
              Transforming healthcare with technology. Connect with verified doctors, manage records, and take control of your health journey.
            </p>

            {/* Contact Info */}
            <div className="space-y-2">
              {[
                { icon: Mail, text: 'support@medicare-connect.com' },
                { icon: Phone, text: '+1 (800) MEDICARE' },
                { icon: MapPin, text: 'San Francisco, CA 94102' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2.5 text-[#6e6e73] text-sm">
                  <Icon className="w-4 h-4 text-blue-500 flex-shrink-0" />
                  <span>{text}</span>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-2.5">
              {social.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-xl bg-white border border-black/[0.07] flex items-center justify-center text-[#6e6e73] hover:text-blue-500 hover:border-blue-200 hover:bg-blue-50 transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category} className="space-y-4">
              <h4 className="font-semibold text-xs tracking-wider uppercase text-[#6e6e73]">
                {category}
              </h4>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.href}
                      className="text-[#1d1d1f] text-sm hover:text-blue-500 transition-colors duration-200"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-black/[0.06]" />

        {/* Bottom Bar */}
        <div className="py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#6e6e73] text-xs">
            © {year} MediCare Connect. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-xs text-[#6e6e73]">
            <a href="#" className="hover:text-blue-500 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-blue-500 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-blue-500 transition-colors">HIPAA Compliance</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
