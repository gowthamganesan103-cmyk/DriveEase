import React from 'react';
import { Link } from 'react-router-dom';
import { Car, Mail, Phone, MapPin, ShieldCheck, Clock, Headphones, Award } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Value props bar */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pb-12 border-b border-slate-800">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-900/50 text-blue-400 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">Verified & Insured</h4>
              <p className="text-xs text-slate-400 mt-0.5">100% sanitized & certified cars</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-900/50 text-blue-400 flex items-center justify-center shrink-0">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">Instant Check-in</h4>
              <p className="text-xs text-slate-400 mt-0.5">Quick digital pickup & return</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-900/50 text-blue-400 flex items-center justify-center shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">Best Price Guarantee</h4>
              <p className="text-xs text-slate-400 mt-0.5">Transparent rates, no hidden fees</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-900/50 text-blue-400 flex items-center justify-center shrink-0">
              <Headphones className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">24/7 Road Assistance</h4>
              <p className="text-xs text-slate-400 mt-0.5">Always ready to support your trip</p>
            </div>
          </div>
        </div>

        {/* Links grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 py-12">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md">
                <Car className="w-5 h-5" />
              </div>
              <span className="text-2xl font-black text-white tracking-tight">
                Drive<span className="text-blue-500">Ease</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed pr-6">
              DriveEase is your premium, reliable car rental platform connecting car owners with enthusiastic drivers. Enjoy seamless bookings, transparent pricing, and instant contactless check-ins.
            </p>
            <div className="space-y-2 text-sm text-slate-400">
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0" />
                <span>100 Tech Park Boulevard, Silicon City, India</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                <span>+91 98765 43210 / 1800-DRIVEASE</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <span>support@drivease.com</span>
              </div>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-blue-400 transition">Home</Link>
              </li>
              <li>
                <Link to="/browse" className="hover:text-blue-400 transition">Browse Vehicles</Link>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-blue-400 transition">How It Works</a>
              </li>
              <li>
                <a href="#why-choose" className="hover:text-blue-400 transition">Why Choose DriveEase</a>
              </li>
              <li>
                <a href="#faq" className="hover:text-blue-400 transition">Frequently Asked Questions</a>
              </li>
            </ul>
          </div>

          {/* Vehicle Categories */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Categories</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/browse?category=suv" className="hover:text-blue-400 transition">SUVs & Off-roaders</Link>
              </li>
              <li>
                <Link to="/browse?category=sedan" className="hover:text-blue-400 transition">Executive Sedans</Link>
              </li>
              <li>
                <Link to="/browse?category=luxury" className="hover:text-blue-400 transition">Luxury & Sports</Link>
              </li>
              <li>
                <Link to="/browse?category=ev" className="hover:text-blue-400 transition">Electric Vehicles (EVs)</Link>
              </li>
              <li>
                <Link to="/browse?category=hatchback" className="hover:text-blue-400 transition">City Hatchbacks</Link>
              </li>
            </ul>
          </div>

          {/* For Car Owners */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">For Owners</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/register" className="hover:text-blue-400 transition">List Your Car</Link>
              </li>
              <li>
                <Link to="/owner/overview" className="hover:text-blue-400 transition">Owner Portal</Link>
              </li>
              <li>
                <span className="text-slate-400">Host Protection Insurance</span>
              </li>
              <li>
                <span className="text-slate-400">Owner Guidelines</span>
              </li>
              <li>
                <span className="text-slate-400">Earnings Calculator</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} DriveEase Technologies Pvt. Ltd. All rights reserved.</p>
          <div className="flex space-x-6">
            <span className="hover:text-slate-400 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-400 cursor-pointer">Terms of Service</span>
            <span className="hover:text-slate-400 cursor-pointer">Cookie Settings</span>
            <span className="hover:text-slate-400 cursor-pointer">Security</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
