"use client"

import Image from "next/image"

const features = [
  {
    title: "Collaborative tracking and visibility",
    description:
      "Track shipments in real-time through status, route updates, and smart search capabilities to improve collaboration, trust, and transparency.",
  },
  {
    title: "Control tower",
    description:
      "Gain a bird's-eye view of operations with insights, analytics, risk alerts, and exception-based handling that helps ensure smooth operations and increased traceability.",
  },
  {
    title: "Data performance and analytics",
    description:
      "Monitor key performance indicators with customizable dashboards and actionable insights. Drive data-driven decisions to improve customer experience and reduce business costs.",
  },
  {
    title: "End-to-end mobile platform",
    description:
      "Manage transportation operations anytime, from mobile—from planning to execution. Empower on-the-go decisioning and enhance efficiency.",
  },
  {
    title: "Alerts and notifications control",
    description:
      "Configure rules and alerts to auto-detect anomalies like SLA breaches, geofence violations, and operational risks.",
  },
  {
    title: "Document centralization",
    description:
      "Access, store, and share all transportation-related documents in one place. Simplify compliance and reduce administrative burden.",
  },
  {
    title: "One-view operations management",
    description:
      "Access end-to-end visibility of orders, carriers, shipments, freight metrics, financial processes, and workforce stability.",
  },
  {
    title: "Trip settlement analytics",
    description:
      "Accelerate and optimize trip settlement and reconciliation processes. Maximize profitability with accurate financial insights.",
  },
]

export default function CapabilitiesSection() {
  return (
    <section
      className="py-10 sm:py-16 px-4 sm:px-6 md:px-10"
      style={{
        background:
          "linear-gradient(309.5deg, #FFFFFF 43.53%, rgba(216, 210, 255, 0.4) 64.22%, rgba(196, 224, 254, 0.4) 84.91%)",
      }}
    >
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Row 1: Content + Image */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Left Text Content */}
          <div>
            <h3 className="mb-3 text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500">
              Capabilities Enabled With
            </h3>
            <p className="text-subheading text-gray-800">
              Instalanes Platform Offers Your Team{" "}
              <span className="text-blue-600 font-medium">Powerful Capabilities</span> To Manage Transportation
              Logistics Anytime, Anywhere
            </p>
          </div>

          {/* Right Image */}
          <div className="w-full flex justify-center">
            <div className="max-w-sm sm:max-w-md w-full">
              <Image
                src="/capability.png"
                alt="Instalanes Platform Features"
                width={600}
                height={400}
                className="w-full h-auto rounded-lg shadow-md"
                priority
              />
            </div>
          </div>
        </div>

        {/* Row 2: Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8 lg:gap-10">
          {features.map((feature, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-5 sm:p-6 hover:shadow-lg transition-all">
              <div className="flex items-start justify-between mb-2">
                <h6 className="text-gray-900">{feature.title}</h6>
                <span className="text-gray-400 text-xl">→</span>
              </div>
              <p className="text-small text-gray-700">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
