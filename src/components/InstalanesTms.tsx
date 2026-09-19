"use client"

import Image from "next/image"
import { motion } from "framer-motion"

export default function InstalanesTms() {
  return (
    <section className="py-16 sm:py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col-reverse md:flex-row items-center justify-between gap-12">
        {/* Left Content */}
        <motion.div
          className="max-w-xl text-left"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-eyebrow text-primary-600 mb-3 inline-block">Unified Platform</span>
          <h2 className="text-ink mb-4">Instalanes TMS</h2>
          <p className="text-large text-ink-muted">
            Simplify and digitize FCL, FTL, PTL, ODC, and warehouse shipments with a unified TMS for Shippers, Carriers,
            3PLs, and LSPs.
          </p>
        </motion.div>

        {/* Right Image */}
        <motion.div
          className="w-full max-w-md md:max-w-lg lg:max-w-xl"
          initial={{ opacity: 0, x: 30, scale: 0.95 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
        >
          <div className="rounded-2xl overflow-hidden shadow-card border border-gray-100 bg-gradient-to-br from-primary-50/50 to-purple-50/50 p-6">
            <Image
              src="/instalanesTms.png"
              alt="Instalanes TMS Diagram"
              width={600}
              height={400}
              className="w-full h-[280px] sm:h-[320px] object-contain"
              priority
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
