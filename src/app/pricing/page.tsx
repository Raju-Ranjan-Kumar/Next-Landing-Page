"use client";

import { ReactTyped } from "react-typed";

export default function PricePage() {
  return (
    <div className="relative bg-gradient-to-br from-blue-50 via-white to-blue-100 min-h-screen py-16 px-4 overflow-x-hidden">
      <div className="max-w-7xl mx-auto text-center">

        {/* Animated Title */}
        <h1 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 animate-fadeIn">
          <ReactTyped
            strings={["Instalanes TMS - Pricing"]}
            typeSpeed={50}
            backSpeed={50}
            loop={false}
          />
        </h1>

        {/* Subtitle */}
        <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto animate-fadeIn delay-200">
          Select your scope — Let us know what fits your transportation business process.
        </p>

        {/* Pricing Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Basic Plan */}
          <div className="bg-white shadow-lg rounded-xl p-8 transform hover:scale-105 hover:shadow-2xl transition duration-500 animate-slideUp">
            <h2 className="text-2xl font-bold text-blue-600">Basic</h2>
            <p className="mt-2 text-gray-500">For small businesses starting with TMS</p>
            <p className="mt-4 text-4xl font-bold text-gray-800">$49<span className="text-lg text-gray-500">/mo</span></p>
            <ul className="mt-4 text-gray-600 space-y-2">
              <li>✔ Core TMS features</li>
              <li>✔ Email support</li>
              <li>✔ 1 Admin account</li>
            </ul>
            <button className="mt-6 px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold rounded-lg shadow-lg hover:scale-110 hover:shadow-2xl transition-transform duration-500 animate-bounce">
              Get Started
            </button>
          </div>

          {/* Pro Plan */}
          <div className="bg-blue-50 shadow-lg rounded-xl p-8 border-2 border-blue-600 transform hover:scale-105 hover:shadow-2xl transition duration-500 animate-slideUp delay-100">
            <h2 className="text-2xl font-bold text-blue-600">Pro</h2>
            <p className="mt-2 text-gray-500">For growing transportation businesses</p>
            <p className="mt-4 text-4xl font-bold text-gray-800">$99<span className="text-lg text-gray-500">/mo</span></p>
            <ul className="mt-4 text-gray-600 space-y-2">
              <li>✔ All Basic features</li>
              <li>✔ Priority support</li>
              <li>✔ 5 Admin accounts</li>
            </ul>
            <button className="mt-6 px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold rounded-lg shadow-lg hover:scale-110 hover:shadow-2xl transition-transform duration-500 animate-bounce">
              Choose Plan
            </button>
          </div>

          {/* Enterprise Plan */}
          <div className="bg-white shadow-lg rounded-xl p-8 transform hover:scale-105 hover:shadow-2xl transition duration-500 animate-slideUp delay-200">
            <h2 className="text-2xl font-bold text-blue-600">Enterprise</h2>
            <p className="mt-2 text-gray-500">For large-scale operations</p>
            <p className="mt-4 text-4xl font-bold text-gray-800">Custom</p>
            <ul className="mt-4 text-gray-600 space-y-2">
              <li>✔ All Pro features</li>
              <li>✔ Dedicated account manager</li>
              <li>✔ Unlimited users</li>
            </ul>
            <button className="mt-6 px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold rounded-lg shadow-lg hover:scale-110 hover:shadow-2xl transition-transform duration-500 animate-bounce">
              Contact Sales
            </button>
          </div>

        </div>
      </div>

      {/* Custom animations via Tailwind */}
      <style jsx>{`
        .animate-fadeIn {
          animation: fadeIn 1s ease forwards;
        }
        .animate-slideUp {
          opacity: 0;
          transform: translateY(20px);
          animation: slideUp 0.8s ease forwards;
        }
        .animate-slideUp.delay-100 {
          animation-delay: 0.1s;
        }
        .animate-slideUp.delay-200 {
          animation-delay: 0.2s;
        }
        @keyframes fadeIn {
          to { opacity: 1; }
        }
        @keyframes slideUp {
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
