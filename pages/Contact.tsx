import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export const Contact: React.FC = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for contacting us! We will get back to you shortly.');
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Get in touch
          </h2>
          <p className="mt-4 text-lg text-gray-500">
            We'd love to hear from you. Here's how you can reach us.
          </p>
        </div>

        <div className="mt-16 bg-white rounded-2xl shadow-xl overflow-hidden lg:grid lg:grid-cols-2">
          {/* Contact Info */}
          <div className="p-10 bg-indigo-700 text-white flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold mb-8">Contact Information</h3>
              <ul className="space-y-6">
                <li className="flex items-start">
                  <Mail className="h-6 w-6 mr-4 mt-1 opacity-80" />
                  <div>
                    <p className="font-semibold">Email</p>
                    <p className="opacity-80">support@edustream.com</p>
                    <p className="opacity-80">careers@edustream.com</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <Phone className="h-6 w-6 mr-4 mt-1 opacity-80" />
                  <div>
                    <p className="font-semibold">Phone</p>
                    <p className="opacity-80">+1 (555) 123-4567</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <MapPin className="h-6 w-6 mr-4 mt-1 opacity-80" />
                  <div>
                    <p className="font-semibold">Office</p>
                    <p className="opacity-80">123 Education Lane<br/>Tech City, CA 94000</p>
                  </div>
                </li>
              </ul>
            </div>
            
            <div className="mt-10 lg:mt-0">
               <h4 className="font-semibold mb-4">Connect with us</h4>
               <div className="flex space-x-4">
                 {/* Social Icons Placeholder */}
                 <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 cursor-pointer transition">
                   <span className="font-bold text-sm">FB</span>
                 </div>
                 <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 cursor-pointer transition">
                    <span className="font-bold text-sm">TW</span>
                 </div>
                 <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 cursor-pointer transition">
                    <span className="font-bold text-sm">IG</span>
                 </div>
               </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="p-10 bg-white">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Send us a message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  required
                  className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  required
                  className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="How can we help you?"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
              >
                <Send className="w-4 h-4 mr-2" />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};