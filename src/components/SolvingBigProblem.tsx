"use client"

import Image from "next/image"
import { motion } from "framer-motion"

export default function BigChallengeSection() {
  return (
    <section
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8"
      style={{
        background: "linear-gradient(180deg, rgba(196, 224, 254, 0.35) 0%, rgba(216, 210, 255, 0.55) 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-eyebrow text-primary-600 mb-3 inline-block">The Problem &amp; The Fix</span>
          <h2 className="mb-4 text-gradient">Solving the Big Challenge</h2>
          <h4 className="text-ink font-medium">Simplifying the Complex Manual Chaos, Digitally</h4>
        </motion.div>

        {/* Card 1 - Challenge Section */}
        <motion.div
          className="bg-white rounded-2xl shadow-card p-6 md:p-10 mb-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            {/* Text Content */}
            <div>
              <h5 className="mb-3 text-ink">What Supply Chain Leaders Want</h5>
              <p className="text-ink-muted mb-5">
                Efficient and visible supply chain management is the goal of every business leader. Having a clear
                understanding of the supply chain and being able to track it in real-time is critical for running a
                successful operation and expanding the business.
              </p>

              <h5 className="mb-2 text-ink">The Challenge</h5>

              <p className="text-ink-muted">
                However, managing the supply chain and maintaining visibility across all teams, systems, documents, and
                process handoffs is extremely complex. Organizations are still relying on emails and phone calls to
                manage and track. This leads to a complex way of working, additional logistics costs, poor experience,
                and low operational control.
              </p>
            </div>

            {/* Image */}
            <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.3 }}>
              <Image
                src="/supplyChain.png"
                alt="Supply Chain Diagram"
                width={600}
                height={400}
                className="w-full h-auto rounded-xl"
                priority
              />
            </motion.div>
          </div>
        </motion.div>

        {/* Card 2 - Digital Solution */}
        <motion.div
          className="bg-white rounded-2xl shadow-card p-6 md:p-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            {/* Image */}
            <motion.div
              className="order-2 md:order-1"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <Image
                src="/digitalSolution.png"
                alt="Instalanes TMS Summary"
                width={600}
                height={400}
                className="w-full h-[320px] object-contain rounded-xl"
                priority
              />
            </motion.div>

            {/* Text Content */}
            <div className="order-1 md:order-2">
              <h5 className="mb-3 text-ink">The Digital Solution</h5>
              <p className="text-ink-muted">
                Currently, there is a need for an impactful global platform that is easy, smart, and accessible by the
                masses — keeping everyone on the same page.
                <br />
                <br />
                Instalanes enhances the ability of supply chain leaders and their teams to make transportation logistics
                a competitive advantage, delivering real impact on business outcomes.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
