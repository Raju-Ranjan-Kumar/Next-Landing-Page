"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function Contact() {
  return (
    <section id="contact" className="py-16 bg-gradient-to-br from-blue-50 via-white to-blue-100">
      <div className="max-w-lg mx-auto text-center px-4 md:px-0">
        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 animate-fadeIn">
          Contact Us
        </h2>
        <p className="mt-2 text-gray-600 animate-fadeIn delay-100">
          We'd love to hear from you! Send us a message below.
        </p>

        {/* Form */}
        <form className="mt-8 space-y-6 animate-slideUp" style={{ animationDelay: "0.2s" }}>
          <Input
            type="text"
            placeholder="Full Name"
            required
            className="border-gray-300 focus:border-gradient-blue focus:ring-2 focus:ring-blue-400 transition duration-500"
          />
          <Input
            type="email"
            placeholder="Email"
            required
            className="border-gray-300 focus:border-gradient-blue focus:ring-2 focus:ring-blue-400 transition duration-500"
          />
          <Input
            type="text"
            placeholder="Contact Number"
            className="border-gray-300 focus:border-gradient-blue focus:ring-2 focus:ring-blue-400 transition duration-500"
          />
          <Input
            type="text"
            placeholder="Subject"
            className="border-gray-300 focus:border-gradient-blue focus:ring-2 focus:ring-blue-400 transition duration-500"
          />
          <textarea
            className="w-full p-3 border rounded-lg border-gray-300 focus:border-gradient-blue focus:ring-2 focus:ring-blue-400 transition duration-500 resize-none"
            placeholder="Message"
            required
            rows={4}
          />

          <Button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold rounded-lg shadow-lg hover:scale-105 hover:shadow-2xl transition-transform duration-500 animate-bounce"
          >
            Send Message
          </Button>
        </form>
      </div>

      {/* Custom animations */}
      <style jsx>{`
        .animate-fadeIn {
          opacity: 0;
          animation: fadeIn 1s ease forwards;
        }
        .animate-fadeIn.delay-100 {
          animation-delay: 0.1s;
        }
        .animate-slideUp {
          opacity: 0;
          transform: translateY(20px);
          animation: slideUp 0.8s ease forwards;
        }
        @keyframes fadeIn {
          to { opacity: 1; }
        }
        @keyframes slideUp {
          to { opacity: 1; transform: translateY(0); }
        }
        .focus\:border-gradient-blue:focus {
          border-image: linear-gradient(to right, #3b82f6, #9333ea) 1;
        }
      `}</style>
    </section>
  );
}
