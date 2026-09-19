"use client"

import { motion } from "framer-motion"
import { ArrowRight, Play } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"

const stats = [
  { value: "9x", label: "Network visibility" },
  { value: "30%", label: "Lower logistics cost" },
  { value: "2x", label: "Faster growth" },
]

export default function Hero() {
  return (
    <section className="relative overflow-hidden min-h-[92vh] flex items-center bg-white">
      {/* Background gradient wash */}
      <div className="absolute inset-0 bg-brand-gradient-soft" />
      <div className="absolute inset-0 bg-hero-radial" />

      {/* Decorative animated blobs */}
      <div className="absolute -top-24 -left-24 w-[380px] h-[380px] bg-primary-300/40 rounded-full blur-3xl animate-blob" />
      <div className="absolute top-1/3 -right-20 w-[420px] h-[420px] bg-accent-purple/25 rounded-full blur-3xl animate-blob [animation-delay:2s]" />
      <div className="absolute -bottom-24 left-1/4 w-[300px] h-[300px] bg-primary-200/50 rounded-full blur-3xl animate-blob [animation-delay:4s]" />

      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.35] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(15,23,42,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.04) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage: "radial-gradient(ellipse 80% 60% at 50% 20%, black 40%, transparent 100%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
        {/* Left Content */}
        <div>
          {/* Tags */}
          <motion.div
            className="flex flex-wrap gap-2 mb-6"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {["Switch to Better", "Switch to Instalanes"].map((tag, i) => (
              <motion.span
                key={i}
                className="px-4 py-1.5 text-sm font-semibold text-primary-600 bg-white/90 rounded-full border border-primary-200 shadow-sm"
                whileHover={{ y: -2, scale: 1.03 }}
              >
                {tag}
              </motion.span>
            ))}
          </motion.div>

          <motion.h1
            className="text-ink mb-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
          >
            Transport
            <br />
            <span className="text-gradient">Management</span>
            <br />
            System
          </motion.h1>

          <motion.p
            className="text-large text-ink-muted max-w-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            Cloud-based SaaS TMS and visibility platform for 3PLs, Shippers, LSPs, Transporters, and Carriers, enabling
            end-to-end efficient transportation logistics operations and collaboration.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="mt-8 flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.6 }}
          >
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Button asChild variant="primary" size="xl" rounded="full" className="shadow-glow w-full sm:w-auto">
                <Link href="/demo">
                  Book a Demo <ArrowRight size={18} className="ml-2" />
                </Link>
              </Button>
            </motion.div>

            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Button asChild variant="outline" size="xl" rounded="full" className="bg-white/80 backdrop-blur w-full sm:w-auto">
                <Link href="/contact" className="flex items-center">
                  <Play size={16} className="mr-2" /> Contact Us
                </Link>
              </Button>
            </motion.div>
          </motion.div>

          {/* Stats row */}
          <motion.div
            className="mt-12 grid grid-cols-3 gap-4 sm:gap-8 max-w-md"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.6 }}
          >
            {stats.map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl sm:text-3xl font-bold text-gradient">{stat.value}</div>
                <div className="text-xs sm:text-sm text-ink-muted mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right Image */}
        <motion.div
          className="relative w-full h-auto"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          <motion.div
            className="rounded-2xl shadow-2xl border border-white/60 overflow-hidden"
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          >
            <Image
              src="/desktopImg.png"
              alt="Instalanes platform dashboard screenshot"
              width={950}
              height={600}
              className="w-full h-auto"
              priority
            />
          </motion.div>

          {/* Floating badge card */}
          <motion.div
            className="hidden sm:flex absolute -bottom-6 -left-6 items-center gap-3 bg-white rounded-2xl shadow-xl px-4 py-3 border border-gray-100"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.5 }}
          >
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500" />
            </span>
            <div>
              <div className="text-sm font-semibold text-ink">Live Tracking</div>
              <div className="text-xs text-ink-muted">Real-time shipment status</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
