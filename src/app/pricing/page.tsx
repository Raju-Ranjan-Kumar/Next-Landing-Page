"use client"

import { motion, type Variants } from "framer-motion"
import Link from "next/link"
import { Check, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const plans = [
  {
    name: "Basic",
    description: "For small businesses starting with TMS",
    price: "$49",
    period: "/mo",
    features: ["Core TMS features", "Email support", "1 Admin account", "Up to 50 shipments / mo"],
    cta: "Get Started",
    href: "/demo",
    highlighted: false,
  },
  {
    name: "Pro",
    description: "For growing transportation businesses",
    price: "$99",
    period: "/mo",
    features: [
      "All Basic features",
      "Priority support",
      "5 Admin accounts",
      "Unlimited shipments",
      "Control tower & analytics",
    ],
    cta: "Choose Plan",
    href: "/demo",
    highlighted: true,
  },
  {
    name: "Enterprise",
    description: "For large-scale operations",
    price: "Custom",
    period: "",
    features: [
      "All Pro features",
      "Dedicated account manager",
      "Unlimited users",
      "Custom integrations",
      "SLA & compliance support",
    ],
    cta: "Contact Sales",
    href: "/contact",
    highlighted: false,
  },
]

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
}

export default function PricePage() {
  return (
    <div className="relative min-h-screen bg-white py-20 sm:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="absolute inset-0 bg-brand-gradient-soft opacity-60" />
      <div className="absolute -top-24 -right-24 w-[340px] h-[340px] bg-primary-200/40 rounded-full blur-3xl animate-blob" />
      <div className="absolute -bottom-24 -left-24 w-[340px] h-[340px] bg-purple-200/40 rounded-full blur-3xl animate-blob [animation-delay:3s]" />

      <div className="relative max-w-7xl mx-auto text-center">
        <motion.span
          className="text-eyebrow text-primary-600 mb-3 inline-block"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Simple, Transparent Pricing
        </motion.span>

        <motion.h1
          className="text-ink"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Instalanes TMS <span className="text-gradient">Pricing</span>
        </motion.h1>

        <motion.p
          className="mt-4 text-large text-ink-muted max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Select your scope — let us know what fits your transportation business process.
        </motion.p>

        {/* Pricing Cards */}
        <motion.div
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-left"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {plans.map((plan) => (
            <motion.div
              key={plan.name}
              variants={cardVariants}
              whileHover={{ y: -8 }}
              className={`relative rounded-2xl p-8 flex flex-col transition-shadow ${
                plan.highlighted
                  ? "bg-ink text-white shadow-2xl shadow-primary-900/30 lg:scale-[1.03]"
                  : "bg-white border border-gray-100 shadow-card hover:shadow-card-hover"
              }`}
            >
              {plan.highlighted && (
                <span className="absolute -top-3 right-8 bg-brand-gradient text-white text-xs font-semibold px-3 py-1 rounded-full shadow-glow">
                  Most Popular
                </span>
              )}

              <h3 className={plan.highlighted ? "text-white" : "text-ink"}>{plan.name}</h3>
              <p className={`mt-2 text-sm ${plan.highlighted ? "text-white/70" : "text-ink-muted"}`}>
                {plan.description}
              </p>

              <div className="mt-6 flex items-baseline gap-1">
                <span className={`text-4xl font-bold ${plan.highlighted ? "text-white" : "text-ink"}`}>
                  {plan.price}
                </span>
                {plan.period && (
                  <span className={`text-lg ${plan.highlighted ? "text-white/60" : "text-ink-muted"}`}>
                    {plan.period}
                  </span>
                )}
              </div>

              <ul className="mt-6 space-y-3 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm">
                    <Check
                      size={16}
                      className={`mt-0.5 shrink-0 ${plan.highlighted ? "text-primary-300" : "text-primary-600"}`}
                    />
                    <span className={plan.highlighted ? "text-white/85" : "text-ink-muted"}>{feature}</span>
                  </li>
                ))}
              </ul>

              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="mt-8">
                <Button
                  asChild
                  variant={plan.highlighted ? "primary" : "outline"}
                  rounded="full"
                  size="lg"
                  className={`w-full ${plan.highlighted ? "shadow-glow" : ""}`}
                >
                  <Link href={plan.href} className="flex items-center justify-center">
                    {plan.cta} <ArrowRight size={16} className="ml-2" />
                  </Link>
                </Button>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
