import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-green-500 to-emerald-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="flex items-center justify-center w-10 h-10 bg-white rounded-lg">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6nPxD5ZDpvvN1_uJb3oiFbM4OWhDv-qMqkw&s" alt="" />
              </div>
              <div>
                <h2 className="text-xl font-bold">ForestGuard</h2>
                <p className="text-green-100 text-sm">Protecting Our Forests</p>
              </div>
            </div>
            <p className="text-green-100 max-w-md">
              Advanced deforestation monitoring system using satellite imagery and AI to protect our planet's vital forest ecosystems.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-green-100 hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" className="text-green-100 hover:text-white transition-colors">About</Link></li>
              <li><Link to="/detect" className="text-green-100 hover:text-white transition-colors">Detect Changes</Link></li>
              <li><Link to="/support" className="text-green-100 hover:text-white transition-colors">Support</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact</h3>
            <ul className="space-y-2 text-green-100">
              <li>support@forestguard.org</li>
              <li>+91 9876543210</li>
              <li>Environmental Protection Agency</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-green-400 mt-8 pt-8 text-center text-green-100">
          <p>&copy; 2025 ForestGuard. All rights reserved. Protecting forests for future generations.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;