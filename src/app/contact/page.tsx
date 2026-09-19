"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Mail, Briefcase, Send, CheckCircle2 } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/lib/constants"

const contactDetails = [
  { icon: Mail, label: "General Inquiries", value: siteConfig.email.contact, href: `mailto:${siteConfig.email.contact}` },
  { icon: Briefcase, label: "Careers", value: siteConfig.email.careers, href: `mailto:${siteConfig.email.careers}` },
]

export default function Contact() {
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
      <div className="absolute -top-24 -left-24 w-[340px] h-[340px] bg-primary-200/40 rounded-full blur-3xl animate-blob" />
      <div className="absolute -bottom-24 -right-24 w-[340px] h-[340px] bg-purple-200/40 rounded-full blur-3xl animate-blob [animation-delay:3s]" />

      <div className="relative max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
        {/* Left: Intro + details */}
        <motion.div
          className="lg:col-span-2"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-eyebrow text-primary-600 mb-3 inline-block">Get in Touch</span>
          <h1 className="text-ink mb-4">
            Let&apos;s talk <span className="text-gradient">logistics</span>
          </h1>
          <p className="text-large text-ink-muted mb-10">
            We&apos;d love to hear from you. Tell us about your transportation operations and our team will get back to
            you within one business day.
          </p>

          <div className="space-y-5">
            {contactDetails.map((item) => {
              const Content = (
                <div className="flex items-center gap-4 group">
                  <div className="w-11 h-11 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center group-hover:bg-primary-600 group-hover:text-white transition-colors">
                    <item.icon size={18} />
                  </div>
                  <div>
                    <div className="text-xs text-ink-muted uppercase tracking-wide">{item.label}</div>
                    <div className="text-ink font-medium">{item.value}</div>
                  </div>
                </div>
              )
              return item.href ? (
                <a key={item.label} href={item.href} className="block">
                  {Content}
                </a>
              ) : (
                <div key={item.label}>{Content}</div>
              )
            })}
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
              <CheckCircle2 className="text-primary-600 mb-4" size={48} />
              <h4 className="text-ink mb-2">Message sent!</h4>
              <p className="text-ink-muted max-w-sm">
                Thanks for reaching out. A member of our team will be in touch shortly.
              </p>
              <Button variant="outline" rounded="full" className="mt-6" onClick={() => setStatus("idle")}>
                Send another message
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
                  <label className="text-small font-medium text-ink mb-1.5 block">Email</label>
                  <Input type="email" placeholder="jane@company.com" required />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-small font-medium text-ink mb-1.5 block">Contact Number</label>
                  <Input type="tel" placeholder="+91 98765 43210" />
                </div>
                <div>
                  <label className="text-small font-medium text-ink mb-1.5 block">Subject</label>
                  <Input type="text" placeholder="How can we help?" />
                </div>
              </div>

              <div>
                <label className="text-small font-medium text-ink mb-1.5 block">Message</label>
                <textarea
                  className="w-full p-3 border rounded-lg border-input focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:border-ring outline-none transition resize-none text-base md:text-sm"
                  placeholder="Tell us about your fleet, network, or use case..."
                  required
                  rows={5}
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
                  {status === "submitting" ? "Sending..." : "Send Message"}
                  <Send size={16} className="ml-1" />
                </Button>
              </motion.div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  )
}
