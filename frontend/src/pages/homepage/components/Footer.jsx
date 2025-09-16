import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const Footer = () => {
  const currentYear = new Date()?.getFullYear();

  const universityPartners = [
    { name: "IIT Delhi", logo: "https://upload.wikimedia.org/wikipedia/en/f/fd/Indian_Institute_of_Technology_Delhi_Logo.svg" },
    { name: "Delhi University", logo: "https://www.du.ac.in/du/uploads/old-du-logo.png" },
    { name: "IIT Bombay", logo: "https://upload.wikimedia.org/wikipedia/en/1/1d/Indian_Institute_of_Technology_Bombay_Logo.svg" },
    { name: "Jamia Millia", logo: "https://www.jmi.ac.in/upload/logo/jmi_logo.png" }
  ];

  const footerLinks = {
    platform: [
      { name: "For Students", path: "/student-dashboard" },
      { name: "For Employers", path: "/employer-connect-portal" },
      { name: "Job Discovery", path: "/job-discovery-engine" },
      { name: "Profile Builder", path: "/profile-builder" },
      { name: "Analytics", path: "/growth-analytics-hub" }
    ],
    company: [
      { name: "About Us", path: "/about" },
      { name: "Careers", path: "/careers" },
      { name: "Press", path: "/press" },
      { name: "Blog", path: "/blog" },
      { name: "Contact", path: "/contact" }
    ],
    support: [
      { name: "Help Center", path: "/help" },
      { name: "Safety Guidelines", path: "/safety" },
      { name: "Community", path: "/community" },
      { name: "Success Stories", path: "/success-stories" },
      { name: "Resources", path: "/resources" }
    ],
    legal: [
      { name: "Privacy Policy", path: "/privacy" },
      { name: "Terms of Service", path: "/terms" },
      { name: "Cookie Policy", path: "/cookies" },
      { name: "Dispute Resolution", path: "/disputes" }
    ]
  };

  const socialLinks = [
    { name: "Twitter", icon: "Twitter", url: "https://twitter.com/frshure" },
    { name: "LinkedIn", icon: "Linkedin", url: "https://linkedin.com/company/frshure" },
    { name: "Instagram", icon: "Instagram", url: "https://instagram.com/frshure" },
    { name: "Facebook", icon: "Facebook", url: "https://facebook.com/frshure" }
  ];

  return (
    <footer className="bg-slate-900 text-white">
      {/* University Partners Section */}
      <div className="border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center mb-6">
            <h3 className="font-heading font-semibold text-lg text-slate-300 mb-2">
              Trusted University Partners
            </h3>
            <p className="text-sm text-slate-400">
              Partnering with India's leading educational institutions
            </p>
          </div>
          <div className="flex items-center justify-center space-x-8 lg:space-x-12">
            {universityPartners?.map((partner, index) => (
              <div key={index} className="flex items-center space-x-2 opacity-70 hover:opacity-100 transition-opacity">
                <Image
                  src={partner?.logo}
                  alt={partner?.name}
                  className="h-8 w-8 object-contain"
                />
                <span className="text-xs text-slate-400 hidden sm:block">{partner?.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <Link to="/homepage" className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-heading font-bold text-xl">F</span>
              </div>
              <span className="font-heading font-bold text-2xl">FRSHURE</span>
            </Link>
            
            <p className="text-slate-400 mb-6 max-w-md">
              India's smartest career platform connecting students with opportunities and employers with talent. Build your future with verified skills and data-driven growth.
            </p>

            {/* Made in India Badge */}
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-green-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">🇮🇳</span>
              </div>
              <span className="text-sm text-slate-400">Proudly Made in India</span>
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-4">
              {socialLinks?.map((social, index) => (
                <a
                  key={index}
                  href={social?.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-slate-700 transition-colors"
                >
                  <Icon name={social?.icon} size={16} className="text-slate-400" />
                </a>
              ))}
            </div>
          </div>

          {/* Platform Links */}
          <div>
            <h4 className="font-heading font-semibold text-white mb-4">Platform</h4>
            <ul className="space-y-3">
              {footerLinks?.platform?.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link?.path}
                    className="text-slate-400 hover:text-white transition-colors text-sm"
                  >
                    {link?.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-heading font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks?.company?.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link?.path}
                    className="text-slate-400 hover:text-white transition-colors text-sm"
                  >
                    {link?.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="font-heading font-semibold text-white mb-4">Support</h4>
            <ul className="space-y-3">
              {footerLinks?.support?.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link?.path}
                    className="text-slate-400 hover:text-white transition-colors text-sm"
                  >
                    {link?.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="border-t border-slate-800 mt-12 pt-8">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h4 className="font-heading font-semibold text-white mb-2">
                Stay Updated with Career Opportunities
              </h4>
              <p className="text-slate-400 text-sm">
                Get weekly insights on trending skills, job market updates, and success stories.
              </p>
            </div>
            <div className="flex space-x-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
              />
              <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col lg:flex-row items-center justify-between space-y-4 lg:space-y-0">
            <div className="text-sm text-slate-400">
              © {currentYear} FRSHURE. All rights reserved.
            </div>
            
            <div className="flex items-center space-x-6">
              {footerLinks?.legal?.map((link, index) => (
                <Link
                  key={index}
                  to={link?.path}
                  className="text-sm text-slate-400 hover:text-white transition-colors"
                >
                  {link?.name}
                </Link>
              ))}
            </div>

            <div className="flex items-center space-x-2 text-sm text-slate-400">
              <Icon name="Shield" size={14} />
              <span>Secure & Verified Platform</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;