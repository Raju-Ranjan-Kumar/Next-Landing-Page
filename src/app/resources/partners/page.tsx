"use client"

import { motion, type Variants } from "framer-motion"
import Link from "next/link"
import { ArrowRight, Handshake, Puzzle, Globe2, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"

const partnerTypes = [
  {
    icon: Handshake,
    title: "Solution Partners",
    description: "Consulting and implementation firms that help shippers and carriers roll out Instalanes end-to-end.",
  },
  {
    icon: Puzzle,
    title: "Technology Partners",
    description: "ERP, WMS, and telematics providers integrating with Instalanes via our open API.",
  },
  {
    icon: Globe2,
    title: "Network Partners",
    description: "3PLs and freight brokerages extending Instalanes visibility across their carrier network.",
  },
  {
    icon: ShieldCheck,
    title: "Compliance Partners",
    description: "Insurance, customs, and regulatory specialists supporting cross-border logistics operations.",
  },
]

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
}

export default function PartnersPage() {
  return (
    <section className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden bg-white">
      <div className="absolute inset-0 bg-brand-gradient-soft opacity-50" />
      <div className="absolute -top-24 -right-24 w-[340px] h-[340px] bg-primary-200/40 rounded-full blur-3xl animate-blob" />

      <div className="relative max-w-5xl mx-auto text-center mb-16">
        <motion.span
          className="text-eyebrow text-primary-600 mb-3 inline-block"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Ecosystem
        </motion.span>
        <motion.h1
          className="text-ink"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Grow With Our <span className="text-gradient">Partner Network</span>
        </motion.h1>
        <motion.p
          className="mt-4 text-large text-ink-muted max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Instalanes partners with consulting firms, technology providers, and logistics networks to deliver a
          connected transportation ecosystem.
        </motion.p>
      </div>

      <motion.div
        className="relative max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {partnerTypes.map((type) => (
          <motion.div
            key={type.title}
            variants={cardVariants}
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

      <motion.div
        className="relative max-w-4xl mx-auto text-center bg-ink rounded-2xl p-10 sm:p-14 overflow-hidden"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6 }}
      >
        <div className="absolute inset-0 bg-brand-gradient opacity-90" />
        <div className="relative z-10">
          <h3 className="text-white mb-3">Interested in partnering with Instalanes?</h3>
          <p className="text-white/80 max-w-xl mx-auto mb-8">
            Tell us about your organization and how you&apos;d like to collaborate — our partnerships team will follow
            up to explore the fit.
          </p>
          <motion.div className="inline-block" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button asChild size="xl" rounded="full" className="bg-white text-primary-700 hover:bg-white/90 shadow-xl">
              <Link href="/contact">
                Become a Partner <ArrowRight size={18} className="ml-2" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
