"use client"

import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function CtaSection() {
  return (
    <section className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-ink">
      <div className="absolute inset-0 bg-brand-gradient opacity-90" />
      <div className="absolute -top-24 -right-24 w-[380px] h-[380px] bg-white/10 rounded-full blur-3xl animate-blob" />
      <div className="absolute -bottom-24 -left-24 w-[320px] h-[320px] bg-white/10 rounded-full blur-3xl animate-blob [animation-delay:3s]" />

      <motion.div
        className="relative z-10 max-w-4xl mx-auto text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-white mb-4">Ready to move freight, the smart way?</h2>
        <p className="text-large text-white/80 max-w-2xl mx-auto mb-10">
          Join shippers, carriers, and LSPs already collaborating on one unified platform. See how Instalanes can
          transform your transportation logistics in a live walkthrough.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button asChild size="xl" rounded="full" className="bg-white text-primary-700 hover:bg-white/90 shadow-xl">
              <Link href="/demo">
                Book a Demo <ArrowRight size={18} className="ml-2" />
              </Link>
            </Button>
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              asChild
              variant="outline"
              size="xl"
              rounded="full"
              className="border-white/40 bg-transparent text-white hover:bg-white/10"
            >
              <Link href="/contact">Talk to Sales</Link>
            </Button>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
