import React from 'react';
import { GraduationCap, Mail, Phone, MapPin } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'academics', label: 'Academics' },
    { id: 'admissions', label: 'Admissions' },
    { id: 'student-life', label: 'Student Life' },
    { id: 'contact', label: 'Contact' },
  ];

  const academicLinks = [
    { id: 'academics', label: 'Science Pathway', hash: 'science' },
    { id: 'academics', label: 'Business Pathway', hash: 'business' },
    { id: 'academics', label: 'Arts Pathway', hash: 'arts' },
    { id: 'academics', label: 'Home Economics', hash: 'home-economics' },
    { id: 'academics', label: 'Visual Arts', hash: 'visual-arts' },
  ];

  const policyLinks = [
    { id: 'privacy-policy', label: 'Privacy Policy' },
    { id: 'terms-of-use', label: 'Terms of Use' },
    { id: 'academic-integrity', label: 'Academic Integrity Policy' },
    { id: 'data-protection', label: 'Data Protection & Compliance' },
  ];

  return (
    <footer className="bg-[#1a2332] text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-[#d4af37] rounded-lg flex items-center justify-center">
                <GraduationCap className="w-7 h-7 text-[#1a2332]" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Deskon</h3>
                <p className="text-sm text-gray-400">Senior High School</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Empowering students with knowledge, skills, and values to excel in a rapidly changing global landscape.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <Mail className="w-4 h-4 text-[#d4af37]" />
                <span>info@deskon.edu</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <Phone className="w-4 h-4 text-[#d4af37]" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <MapPin className="w-4 h-4 text-[#d4af37]" />
                <span>123 Education Lane, Academic City</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => onNavigate(link.id)}
                    className="text-gray-400 hover:text-[#d4af37] transition-colors text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Academic Pathways */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Academic Pathways</h4>
            <ul className="space-y-3">
              {academicLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => onNavigate(link.id)}
                    className="text-gray-400 hover:text-[#d4af37] transition-colors text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Policies</h4>
            <ul className="space-y-3">
              {policyLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => onNavigate(link.id)}
                    className="text-gray-400 hover:text-[#d4af37] transition-colors text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm text-center md:text-left">
              © {currentYear} Deskon Education Group. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <button
                onClick={() => onNavigate('privacy-policy')}
                className="text-gray-500 hover:text-[#d4af37] transition-colors text-sm"
              >
                Privacy
              </button>
              <button
                onClick={() => onNavigate('terms-of-use')}
                className="text-gray-500 hover:text-[#d4af37] transition-colors text-sm"
              >
                Terms
              </button>
              <button
                onClick={() => onNavigate('contact')}
                className="text-gray-500 hover:text-[#d4af37] transition-colors text-sm"
              >
                Contact
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
