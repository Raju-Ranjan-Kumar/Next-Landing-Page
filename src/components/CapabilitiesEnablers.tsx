"use client"

import Image from "next/image"
import { motion, type Variants } from "framer-motion"
import {
  Radar,
  Building2,
  BarChart3,
  Smartphone,
  BellRing,
  FileStack,
  LayoutDashboard,
  Wallet,
} from "lucide-react"

const features = [
  {
    title: "Collaborative tracking and visibility",
    description:
      "Track shipments in real-time through status, route updates, and smart search capabilities to improve collaboration, trust, and transparency.",
    icon: Radar,
  },
  {
    title: "Control tower",
    description:
      "Gain a bird's-eye view of operations with insights, analytics, risk alerts, and exception-based handling that helps ensure smooth operations and increased traceability.",
    icon: Building2,
  },
  {
    title: "Data performance and analytics",
    description:
      "Monitor key performance indicators with customizable dashboards and actionable insights. Drive data-driven decisions to improve customer experience and reduce business costs.",
    icon: BarChart3,
  },
  {
    title: "End-to-end mobile platform",
    description:
      "Manage transportation operations anytime, from mobile—from planning to execution. Empower on-the-go decisioning and enhance efficiency.",
    icon: Smartphone,
  },
  {
    title: "Alerts and notifications control",
    description:
      "Configure rules and alerts to auto-detect anomalies like SLA breaches, geofence violations, and operational risks.",
    icon: BellRing,
  },
  {
    title: "Document centralization",
    description:
      "Access, store, and share all transportation-related documents in one place. Simplify compliance and reduce administrative burden.",
    icon: FileStack,
  },
  {
    title: "One-view operations management",
    description:
      "Access end-to-end visibility of orders, carriers, shipments, freight metrics, financial processes, and workforce stability.",
    icon: LayoutDashboard,
  },
  {
    title: "Trip settlement analytics",
    description:
      "Accelerate and optimize trip settlement and reconciliation processes. Maximize profitability with accurate financial insights.",
    icon: Wallet,
  },
]

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
}

export default function CapabilitiesSection() {
  return (
    <section
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8"
      style={{
        background:
          "linear-gradient(309.5deg, #FFFFFF 43.53%, rgba(216, 210, 255, 0.35) 64.22%, rgba(196, 224, 254, 0.35) 84.91%)",
      }}
    >
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Row 1: Content + Image */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Left Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-eyebrow text-primary-600 mb-3 inline-block">What You Get</span>
            <h3 className="mb-4 text-gradient">Capabilities Enabled With</h3>
            <p className="text-subheading text-ink-muted">
              Instalanes Platform offers your team{" "}
              <span className="text-primary-600 font-semibold">powerful capabilities</span> to manage transportation
              logistics anytime, anywhere.
            </p>
          </motion.div>

          {/* Right Image */}
          <motion.div
            className="w-full flex justify-center"
            initial={{ opacity: 0, x: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
          >
            <div className="max-w-sm sm:max-w-md w-full">
              <Image
                src="/capability.png"
                alt="Instalanes Platform Features"
                width={600}
                height={400}
                className="w-full h-auto rounded-xl shadow-card"
                priority
              />
            </div>
          </motion.div>
        </div>

        {/* Row 2: Feature Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={cardVariants}
              whileHover={{ y: -6, scale: 1.02 }}
              className="group bg-white rounded-xl shadow-sm border border-gray-100 p-5 sm:p-6 hover:shadow-card-hover hover:border-primary-200 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center group-hover:bg-primary-600 group-hover:text-white transition-colors duration-300">
                  <feature.icon size={18} />
                </div>
                <span className="text-gray-300 text-xl group-hover:text-primary-400 group-hover:translate-x-1 transition-all duration-300">→</span>
              </div>
              <h6 className="text-ink mb-2">{feature.title}</h6>
              <p className="text-small text-ink-muted">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
