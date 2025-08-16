"use client"

import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"

export default function Hero() {
  return (
    <section
      className="relative overflow-hidden min-h-screen flex items-center"
      style={{
        background:
          "linear-gradient(180deg, rgba(216, 210, 255, 0.7) 0%, rgba(183, 215, 255, 0.7) 47.14%, rgba(216, 210, 255, 0.7) 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
        {/* Left Content */}
        <div className="z-10">
          {/* Tags */}
          <motion.div
            className="flex flex-wrap gap-2 mb-5"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {["Switch to Better", "Switch to Instalanes"].map((tag, i) => (
              <span
                key={i}
                className="px-4 py-1 text-sm font-medium text-[#2A6FF1] bg-white rounded-full border border-[#2A6FF1]"
              >
                {tag}
              </span>
            ))}
          </motion.div>

          <motion.h1
            className="text-[#232323] capitalize mb-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Transport
            <br />
            Management
            <br />
            System
          </motion.h1>

          <motion.p
            className="text-large text-[#585858] max-w-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            Cloud-based SaaS TMS and visibility platform for 3PLs, Shippers, LSPs, Transporters, and Carriers, enabling
            end-to-end efficient transportation logistics operations and collaboration
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="mt-6 flex flex-col sm:flex-row gap-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            {/* Primary Button */}
            <Button asChild variant="primary" size="xl" rounded="full">
              <Link href="/demo">
                Book a Demo <ArrowRight size={18} className="ml-2" />
              </Link>
            </Button>

            {/* Outline Button */}
            <Button asChild variant="outline" size="xl" rounded="full">
              <Link href="/contact">
                Contact Us <ArrowRight size={18} className="ml-2" />
              </Link>
            </Button>
          </motion.div>
        </div>

        {/* Right Image */}
        <motion.div
          className="relative w-full h-auto"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <div className="rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
            <Image
              src="/desktopImg.png"
              alt="Platform Screenshot"
              width={950}
              height={600}
              // className="w-full h-auto object-cover"
              priority
            />
          </div>
        </motion.div>
      </div>

      {/* Decorative Shape (optional) */}
      <div className="absolute -bottom-16 -left-20 w-[300px] h-[300px] bg-blue-100 rounded-full opacity-30 blur-3xl z-0"></div>
    </section>
  )
}
