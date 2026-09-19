"use client"

import { motion, type Variants } from "framer-motion"
import Link from "next/link"
import { ArrowRight, Truck, Package, Warehouse, Container } from "lucide-react"
import { Button } from "@/components/ui/button"

const shipmentTypes = [
  { icon: Truck, title: "FTL", description: "Full Truck Load planning, tracking, and settlement in one workflow." },
  { icon: Package, title: "PTL", description: "Consolidate Part Truck Load freight with smart route optimization." },
  { icon: Container, title: "ODC", description: "Manage Over Dimensional Cargo with specialized documentation." },
  { icon: Warehouse, title: "Warehouse", description: "Connect warehouse operations to your transportation network." },
]

const capabilities = [
  "Order and shipment lifecycle management",
  "Carrier onboarding and rate management",
  "Real-time GPS and status tracking",
  "Automated POD and e-invoicing",
  "Control tower with exception alerts",
  "Trip settlement and reconciliation",
]

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
}

export default function TmsSolutionsPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-brand-gradient-soft opacity-60" />
        <div className="absolute -top-24 -left-24 w-[340px] h-[340px] bg-primary-200/40 rounded-full blur-3xl animate-blob" />

        <div className="relative max-w-4xl mx-auto text-center">
          <motion.span
            className="text-eyebrow text-primary-600 mb-3 inline-block"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            TMS Solutions
          </motion.span>
          <motion.h1
            className="text-ink"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            One TMS for every <span className="text-gradient">mode of freight</span>
          </motion.h1>
          <motion.p
            className="mt-4 text-large text-ink-muted max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Simplify and digitize FCL, FTL, PTL, ODC, and warehouse shipments with a unified platform for Shippers,
            Carriers, 3PLs, and LSPs.
          </motion.p>
          <motion.div
            className="mt-8 flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Button asChild variant="primary" size="xl" rounded="full" className="shadow-glow">
              <Link href="/demo">
                Book a Demo <ArrowRight size={18} className="ml-2" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="xl" rounded="full" className="bg-white/80 backdrop-blur">
              <Link href="/pricing">View Pricing</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Shipment types */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center max-w-2xl mx-auto mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-ink mb-3">Built for every shipment type</h2>
            <p className="text-ink-muted text-large">
              A single platform that adapts to how your freight actually moves.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {shipmentTypes.map((type) => (
              <motion.div
                key={type.title}
                variants={itemVariants}
                whileHover={{ y: -6 }}
                className="bg-white rounded-2xl border border-gray-100 shadow-card hover:shadow-card-hover hover:border-primary-200 transition-all p-6 text-center"
              >
                <div className="mx-auto mb-4 w-12 h-12 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center">
                  <type.icon size={22} />
                </div>
                <h6 className="text-ink mb-2">{type.title}</h6>
                <p className="text-small text-ink-muted">{type.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Capabilities list */}
      <section
        className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8"
        style={{ background: "linear-gradient(180deg, rgba(196, 224, 254, 0.35) 0%, rgba(216, 210, 255, 0.5) 100%)" }}
      >
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-ink mb-4">Everything you need, out of the box</h3>
            <p className="text-ink-muted text-large mb-2">
              From planning to settlement, Instalanes TMS covers the full transportation lifecycle so your teams work
              from a single source of truth.
            </p>
          </motion.div>

          <motion.ul
            className="space-y-3"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {capabilities.map((item) => (
              <motion.li
                key={item}
                variants={itemVariants}
                className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 shadow-sm"
              >
                <span className="w-2 h-2 rounded-full bg-primary-600 shrink-0" />
                <span className="text-ink font-medium text-sm">{item}</span>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>
    </div>
  )
}
