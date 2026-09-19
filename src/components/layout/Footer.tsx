"use client"

import type React from "react"

import { motion, useInView, type Variants } from "framer-motion"
import { useRef, useState } from "react"
import { Mail, ArrowRight } from "lucide-react"
import Link from "next/link"
import { siteConfig, footerLinks } from "@/lib/constants"

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const itemVariants: Variants = {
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
    <footer className="relative bg-ink text-gray-300 pt-14 pb-10 overflow-hidden" ref={ref}>
      <div className="absolute top-0 left-0 right-0 h-px bg-brand-gradient" />
      <div className="absolute -top-32 right-0 w-[420px] h-[420px] bg-primary-600/10 rounded-full blur-3xl" />

      <motion.div
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <motion.div variants={itemVariants} className="max-w-3xl">
          <motion.h2
            className="text-2xl font-semibold text-white mb-3"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            {siteConfig.name}
          </motion.h2>
          <motion.p
            className="text-sm leading-relaxed"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {siteConfig.description}
          </motion.p>
        </motion.div>

        <motion.div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8" variants={containerVariants}>
          {/* Company */}
          <motion.div variants={itemVariants}>
            <motion.h5
              className="font-semibold text-white mb-2"
              whileHover={{ color: "#3B82F6" }}
              transition={{ duration: 0.2 }}
            >
              Company
            </motion.h5>
            <ul className="space-y-2 text-sm">
              {footerLinks.company.map((item, index) => (
                <li key={index} className="text-gray-400">
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* TMS Capabilities */}
          <motion.div variants={itemVariants}>
            <motion.h5
              className="font-semibold text-white mb-2"
              whileHover={{ color: "#3B82F6" }}
              transition={{ duration: 0.2 }}
            >
              TMS Capabilities
            </motion.h5>
            <ul className="space-y-2 text-sm">
              {footerLinks.capabilities.map((item, index) => (
                <li key={index} className="text-gray-400">
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Resources */}
          <motion.div variants={itemVariants}>
            <motion.h5
              className="font-semibold text-white mb-2"
              whileHover={{ color: "#3B82F6" }}
              transition={{ duration: 0.2 }}
            >
              Resources
            </motion.h5>
            <ul className="space-y-2 text-sm">
              {[
                { label: "Blogs", href: "/resources/blog" },
                { label: "Partnering", href: "/resources/partners" },
                { label: "Pricing - Get Quote", href: "/pricing" },
              ].map((item) => (
                <motion.li key={item.label} whileHover={{ x: 5 }} transition={{ duration: 0.2 }}>
                  <Link href={item.href} className="text-gray-400 hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div variants={itemVariants}>
            <motion.h5
              className="font-semibold text-white mb-2"
              whileHover={{ color: "#3B82F6" }}
              transition={{ duration: 0.2 }}
            >
              Contact us
            </motion.h5>
            <ul className="space-y-2 text-sm">
              <motion.li whileHover={{ x: 5 }} transition={{ duration: 0.2 }}>
                <a
                  href={`mailto:${siteConfig.email.contact}`}
                  className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                >
                  <Mail size={16} /> {siteConfig.email.contact}
                </a>
              </motion.li>
              <motion.li whileHover={{ x: 5 }} transition={{ duration: 0.2 }}>
                <a
                  href={`mailto:${siteConfig.email.careers}`}
                  className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                >
                  <Mail size={16} /> {siteConfig.email.careers}
                </a>
              </motion.li>
            </ul>
          </motion.div>
        </motion.div>

        <motion.div variants={itemVariants}>
          <motion.form
            className="flex max-w-md gap-2"
            onSubmit={handleSubscribe}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            <motion.input
              type="email"
              placeholder="Enter email for updates"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-4 py-2.5 bg-white/5 border border-gray-700 rounded-full text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-primary-400 transition-colors duration-200"
              whileFocus={{ scale: 1.02 }}
              required
            />
            <motion.button
              type="submit"
              className="px-5 py-2.5 bg-brand-gradient text-white rounded-full text-sm font-semibold flex items-center gap-1.5 disabled:opacity-50"
              whileHover={{ scale: 1.05 }}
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
          variants={itemVariants}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          Copyright © {new Date().getFullYear()} Instalanes.com. All rights reserved.
        </motion.div>
      </motion.div>
    </footer>
  )
}
