"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { CalendarCheck2, CheckCircle2, Sparkles } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

const highlights = [
  "A guided walkthrough of the Instalanes control tower",
  "How real-time tracking works across FTL, PTL, and ODC",
  "A look at analytics, alerts, and trip settlement",
  "Answers to your specific network and integration questions",
]

export default function DemoPage() {
  const [status, setStatus] = useState<"idle" | "submitting" | "submitted">("idle")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("submitting")
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setStatus("submitted")
  }

  return (
    <section className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden bg-white">
      <div className="absolute inset-0 bg-brand-gradient-soft opacity-60" />
      <div className="absolute -top-24 -right-24 w-[340px] h-[340px] bg-primary-200/40 rounded-full blur-3xl animate-blob" />
      <div className="absolute -bottom-24 -left-24 w-[340px] h-[340px] bg-purple-200/40 rounded-full blur-3xl animate-blob [animation-delay:3s]" />

      <div className="relative max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
        {/* Left: Intro */}
        <motion.div
          className="lg:col-span-2"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-eyebrow text-primary-600 mb-3 inline-block">Book a Demo</span>
          <h1 className="text-ink mb-4">
            See Instalanes <span className="text-gradient">in action</span>
          </h1>
          <p className="text-large text-ink-muted mb-8">
            Book a 30-minute walkthrough tailored to your transportation operations. No pressure, just a clear look
            at how the platform fits your network.
          </p>

          <div className="space-y-4">
            {highlights.map((item) => (
              <div key={item} className="flex items-start gap-3">
                <CheckCircle2 size={18} className="text-primary-600 mt-0.5 shrink-0" />
                <span className="text-ink-muted text-sm">{item}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 flex items-center gap-3 bg-primary-50 rounded-xl px-4 py-3 border border-primary-100">
            <Sparkles size={18} className="text-primary-600 shrink-0" />
            <span className="text-sm text-ink-muted">
              Most teams are live on Instalanes within <span className="font-semibold text-ink">2–4 weeks</span>.
            </span>
          </div>
        </motion.div>

        {/* Right: Form */}
        <motion.div
          className="lg:col-span-3 bg-white rounded-2xl shadow-card border border-gray-100 p-6 sm:p-10"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          {status === "submitted" ? (
            <motion.div
              className="flex flex-col items-center justify-center text-center py-16"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
            >
              <CalendarCheck2 className="text-primary-600 mb-4" size={48} />
              <h4 className="text-ink mb-2">Request received!</h4>
              <p className="text-ink-muted max-w-sm">
                Our team will reach out shortly to find a time that works for your demo.
              </p>
              <Button variant="outline" rounded="full" className="mt-6" onClick={() => setStatus("idle")}>
                Book another demo
              </Button>
            </motion.div>
          ) : (
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-small font-medium text-ink mb-1.5 block">Full Name</label>
                  <Input type="text" placeholder="Jane Doe" required />
                </div>
                <div>
                  <label className="text-small font-medium text-ink mb-1.5 block">Work Email</label>
                  <Input type="email" placeholder="jane@company.com" required />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-small font-medium text-ink mb-1.5 block">Company</label>
                  <Input type="text" placeholder="Company name" required />
                </div>
                <div>
                  <label className="text-small font-medium text-ink mb-1.5 block">Role</label>
                  <Input type="text" placeholder="e.g. Logistics Manager" />
                </div>
              </div>

              <div>
                <label className="text-small font-medium text-ink mb-1.5 block">What would you like us to cover?</label>
                <textarea
                  className="w-full p-3 border rounded-lg border-input focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:border-ring outline-none transition resize-none text-base md:text-sm"
                  placeholder="Tell us about your fleet size, shipment types, or current tools..."
                  rows={4}
                />
              </div>

              <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  rounded="full"
                  className="w-full shadow-glow"
                  disabled={status === "submitting"}
                >
                  {status === "submitting" ? "Submitting..." : "Request Demo"}
                  <CalendarCheck2 size={16} className="ml-1" />
                </Button>
              </motion.div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  )
}
