"use client"

import { motion, type Variants } from "framer-motion"
import { Eye, Users, Gauge, TrendingUp } from "lucide-react"

const features = [
  {
    title: "Visibility",
    description:
      "Nine-layered visibility gives you unmatched control and understanding of what's happening on your network. See everything at a glance.",
    value: "9x",
    icon: Eye,
  },
  {
    title: "Collaboration",
    description:
      "Boost your team's productivity and experience. Empower your team and enhance the effectiveness of every stakeholder.",
    value: "100%",
    icon: Users,
  },
  {
    title: "Optimization",
    description:
      "By digitizing your processes, you can eliminate manual tasks and standardize your operations to lower costs.",
    value: "~30%",
    icon: Gauge,
  },
  {
    title: "Growth",
    description:
      "The network provides opportunities for businesses to expand quickly and grow rapidly in new geographic areas.",
    value: "~2x",
    icon: TrendingUp,
  },
]

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 120, damping: 15 } },
  hover: {
    scale: 1.03,
    y: -6,
    transition: { type: "spring", stiffness: 300, damping: 20 },
  },
}

export default function WhyInstaleanesPlateform() {
  return (
    <section id="features" className="relative py-16 md:py-24 bg-gradient-to-b from-white via-slate-50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 max-w-4xl mx-auto">
          <motion.span
            className="text-eyebrow text-primary-600 inline-block mb-3"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Why Instalanes
          </motion.span>

          <motion.h2
            className="mb-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            One platform, <span className="text-gradient">built for logistics</span>
          </motion.h2>

          <motion.h4
            className="text-ink-muted mb-5 font-medium"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            Collaborative platform for shippers, carriers and logistics professionals to move freight with ease
          </motion.h4>

          <motion.p
            className="text-large text-ink-muted max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Instalanes enhances the ability of supply chain leaders and their teams to make transportation logistics a
            competitive advantage — delivering real impact on business outcomes.
          </motion.p>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              className="group bg-white rounded-2xl p-7 text-center cursor-pointer shadow-card border border-gray-100 hover:shadow-card-hover hover:border-primary-200 transition-all duration-300 relative overflow-hidden"
              variants={cardVariants}
              whileHover="hover"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary-50/60 to-purple-50/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative z-10">
                <motion.div
                  className="mx-auto mb-4 w-12 h-12 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center group-hover:bg-primary-600 group-hover:text-white transition-colors duration-300"
                  whileHover={{ rotate: [0, -8, 8, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  <feature.icon size={22} />
                </motion.div>

                <motion.div
                  className="text-3xl md:text-4xl font-bold text-gradient mb-2"
                  whileHover={{ scale: 1.06 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {feature.value}
                </motion.div>

                <h6 className="mb-2 uppercase tracking-wide text-ink">{feature.title}</h6>

                <p className="text-ink-muted text-small">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
