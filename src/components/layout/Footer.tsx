"use client"

import type React from "react"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Mail, ArrowRight } from "lucide-react"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
}

export default function Footer() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })
  const [email, setEmail] = useState("")
  const [isSubscribing, setIsSubscribing] = useState(false)

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubscribing(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsSubscribing(false)
    setEmail("")
  }

  return (
    <footer className="bg-black text-gray-300 py-12" ref={ref}>
      <motion.div
        className="max-w-7xl mx-auto px-6 space-y-8"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <motion.div variants={itemVariants as any}>
          <motion.h2
            className="text-2xl font-semibold text-white mb-2"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            Instalanes
          </motion.h2>
          <motion.p
            className="text-sm max-w-3xl"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Instalanes is a Transport management and visibility platform that helps businesses improve their supply
            chain visibility, collaboration, growth, and efficiency. The platform helps users to manage and track their
            supply chain, as well as to access performance insights that help teams make better decisions.
          </motion.p>
        </motion.div>

        <motion.div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8" variants={containerVariants}>
          {/* Company */}
          <motion.div variants={itemVariants as any}>
            <motion.h5
              className="font-semibold text-white mb-2"
              whileHover={{ color: "#3B82F6" }}
              transition={{ duration: 0.2 }}
            >
              Company
            </motion.h5>
            <ul className="space-y-1 text-sm">
              {["About", "Careers", "Terms", "Privacy policy", "Privacy policy for DSignal App"].map((item, index) => (
                <motion.li
                  key={index}
                  whileHover={{ x: 5, color: "#9CA3AF" }}
                  transition={{ duration: 0.2 }}
                  className="cursor-pointer"
                >
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* TMS Capabilities */}
          <motion.div variants={itemVariants as any}>
            <motion.h5
              className="font-semibold text-white mb-2"
              whileHover={{ color: "#3B82F6" }}
              transition={{ duration: 0.2 }}
            >
              TMS Capabilities
            </motion.h5>
            <ul className="space-y-1 text-sm">
              {["Consulting", "Data analytics", "Business intelligence", "Process automation"].map((item, index) => (
                <motion.li
                  key={index}
                  whileHover={{ x: 5, color: "#9CA3AF" }}
                  transition={{ duration: 0.2 }}
                  className="cursor-pointer"
                >
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Resources */}
          <motion.div variants={itemVariants as any}>
            <motion.h5
              className="font-semibold text-white mb-2"
              whileHover={{ color: "#3B82F6" }}
              transition={{ duration: 0.2 }}
            >
              Resources
            </motion.h5>
            <ul className="space-y-1 text-sm">
              {["Blogs", "Partnering", "Pricing - Get Quote", "Pay here"].map((item, index) => (
                <motion.li
                  key={index}
                  whileHover={{ x: 5, color: "#9CA3AF" }}
                  transition={{ duration: 0.2 }}
                  className="cursor-pointer"
                >
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div variants={itemVariants as any}>
            <motion.h5
              className="font-semibold text-white mb-2"
              whileHover={{ color: "#3B82F6" }}
              transition={{ duration: 0.2 }}
            >
              Contact us
            </motion.h5>
            <ul className="space-y-1 text-sm">
              <motion.li
                className="flex items-center gap-2 cursor-pointer"
                whileHover={{ x: 5, color: "#9CA3AF" }}
                transition={{ duration: 0.2 }}
              >
                <Mail size={16} /> contact@instalanes.com
              </motion.li>
              <motion.li
                className="flex items-center gap-2 cursor-pointer"
                whileHover={{ x: 5, color: "#9CA3AF" }}
                transition={{ duration: 0.2 }}
              >
                <Mail size={16} /> careers@instalanes.com
              </motion.li>
            </ul>
          </motion.div>
        </motion.div>

        <motion.div variants={itemVariants as any}>
          <motion.form
            className="flex max-w-md gap-2"
            onSubmit={handleSubscribe}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            <motion.input
              type="email"
              placeholder="Enter Email for updates"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-4 py-2 bg-black border border-gray-600 rounded text-sm focus:outline-none focus:border-white transition-colors duration-200"
              whileFocus={{ borderColor: "#3B82F6", scale: 1.02 }}
              required
            />
            <motion.button
              type="submit"
              className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded text-sm flex items-center gap-1 disabled:opacity-50"
              whileHover={{ scale: 1.05, backgroundColor: "#4B5563" }}
              whileTap={{ scale: 0.95 }}
              disabled={isSubscribing}
            >
              <span>{isSubscribing ? "Subscribing..." : "Subscribe"}</span>
              <motion.div
                animate={isSubscribing ? { rotate: 360 } : { rotate: 0 }}
                transition={{ duration: 1, repeat: isSubscribing ? Number.POSITIVE_INFINITY : 0 }}
              >
                <ArrowRight className="h-4 w-4" />
              </motion.div>
            </motion.button>
          </motion.form>
        </motion.div>

        <motion.div
          className="text-xs text-gray-500 border-t border-gray-700 pt-4"
          variants={itemVariants as any}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          Gravity44 / Copyright © 2024 Instalanes.com. All rights reserved.
        </motion.div>
      </motion.div>
    </footer>
  )
}
