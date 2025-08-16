"use client"

import { motion } from "framer-motion"

const features = [
  {
    title: "Visibility",
    description:
      "Nine-layered visibility gives you unmatched control and understanding of what's happening on your network. See everything at a glance.",
    value: "9x",
  },
  {
    title: "Collaboration",
    description:
      "Boost your teams productivity and experience. Empower your team, enhance effectiveness of your teams.",
    value: "100%",
  },
  {
    title: "Optimization",
    description:
      "By digitizing your processes, you can eliminate manual tasks and standardize your operations to lower costs.",
    value: "~30%",
  },
  {
    title: "Growth",
    description:
      "The network provides opportunities for businesses to expand quickly and help businesses grow rapidly in new geographic areas.",
    value: "~2x",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 120, damping: 15 } },
  hover: {
    scale: 1.02,
    y: -4,
    transition: { type: "spring", stiffness: 300, damping: 20 },
  },
}

export default function WhyInstaleanesPlateform() {
  return (
    <section id="features" className="py-16 md:py-24 bg-gradient-to-br from-slate-50 via-white to-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 max-w-4xl mx-auto">
          <motion.h2
            className="text-gray-900 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Why{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              Instalanes Platform
            </span>
            ?
          </motion.h2>

          <motion.h4
            className="text-gray-800 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Collaborative Platform For Shippers, Carriers And Logistics Professionals To Move Freight With Ease
          </motion.h4>

          <motion.p
            className="text-large text-gray-600 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Instalanes platform enhances the ability of supply chain leaders and their teams to make transportation
            logistics a competitive advantage. With the value proposition offered, your teams can deliver real impact on
            business outcomes.
          </motion.p>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="group bg-white/80 backdrop-blur-sm rounded-xl p-6 text-center cursor-pointer shadow-sm border border-gray-200/50 hover:shadow-md hover:border-blue-300/50 transition-all duration-300 relative overflow-hidden"
              variants={cardVariants as any}
              whileHover="hover"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 to-purple-50/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl" />

              <div className="relative z-10">
                <motion.div
                  className="text-3xl md:text-4xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-3"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {feature.value}
                </motion.div>

                <h6 className="text-gray-900 mb-3 uppercase tracking-wide">{feature.title}</h6>

                <p className="text-gray-600 text-small">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
