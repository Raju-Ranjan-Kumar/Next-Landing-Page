"use client"

import { motion, useInView, type Variants } from "framer-motion"
import { useRef } from "react"
import { GiQuicksand } from "react-icons/gi"
import { SiBuiltbybit, SiArkecosystem } from "react-icons/si"
import { RiShieldUserLine } from "react-icons/ri"
import { GoReport, GoLightBulb } from "react-icons/go"
import { IoChatbubbleOutline } from "react-icons/io5"
import { LuNetwork, LuCircleDollarSign } from "react-icons/lu"
import { FiBell, FiZap, FiCpu, FiUsers, FiGlobe, FiShare2, FiDatabase } from "react-icons/fi"

const features = [
  { label: "Mobile Driven", icon: <FiShare2 size={24} /> },
  { label: "Instant PoD & Invoicing", icon: <LuNetwork size={24} /> },
  { label: "Smart Notifications", icon: <FiBell size={24} /> },
  { label: "Control Tower View", icon: <IoChatbubbleOutline size={24} /> },
  { label: "Next Action Ready", icon: <FiZap size={24} /> },
  { label: "Centralized Documentation", icon: <FiUsers size={24} /> },
  { label: "Auto Status Reporting", icon: <GoReport size={24} /> },
  { label: "API-Enabled", icon: <FiCpu size={24} /> },
  { label: "Data Intelligence", icon: <FiDatabase size={24} /> },
  { label: "Intuitive Interface", icon: <RiShieldUserLine size={24} /> },
  { label: "Neutral SaaS Platform", icon: <GoLightBulb size={24} /> },
  { label: "Networked & Collaborative", icon: <LuCircleDollarSign size={24} /> },
  { label: "Quick Implementation", icon: <GiQuicksand size={24} /> },
  { label: "Built For Everyone", icon: <SiBuiltbybit size={24} /> },
  { label: "Global & Scalable", icon: <FiGlobe size={24} /> },
  { label: "Collaborative Ecosystem", icon: <SiArkecosystem size={24} /> },
]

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
  hidden: {
    opacity: 0,
    y: 30,
    scale: 0.9,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
}

const headerVariants: Variants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
}

export default function FeaturesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white" ref={ref}>
      <motion.div
        className="max-w-7xl mx-auto text-center mb-12"
        variants={headerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <motion.span
          className="text-eyebrow text-primary-600 mb-3 inline-block"
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.5 }}
        >
          At a Glance
        </motion.span>
        <motion.h2
          className="text-ink"
          initial={{ opacity: 0, y: -20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Features
        </motion.h2>
        <motion.p
          className="mt-3 text-ink-muted text-sm sm:text-base max-w-xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          Instalanes platform makes you stand out in front of your customers by offering
        </motion.p>
      </motion.div>

      <motion.div
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6 max-w-6xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        {features.map((feature, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            whileHover={{
              scale: 1.05,
              y: -5,
              transition: { duration: 0.2 },
            }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-br from-primary-50 to-purple-50 rounded-xl px-4 py-6 flex flex-col items-center justify-center text-center border border-transparent hover:border-primary-200 hover:shadow-card transition-all duration-300 cursor-pointer"
          >
            <motion.div
              className="text-primary-600 mb-3"
              whileHover={{
                rotate: [0, -10, 10, 0],
                transition: { duration: 0.5 },
              }}
            >
              {feature.icon}
            </motion.div>
            <p className="text-sm font-medium text-ink">{feature.label}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
