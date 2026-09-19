"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Calendar, Tag } from "lucide-react"
import { blogPosts } from "@/lib/blog"

export default function BlogPage() {
  return (
    <section className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden bg-white">
      <div className="absolute inset-0 bg-brand-gradient-soft opacity-50" />

      <div className="relative max-w-5xl mx-auto text-center mb-16">
        <motion.span
          className="text-eyebrow text-primary-600 mb-3 inline-block"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Instalanes Blog
        </motion.span>
        <motion.h1
          className="text-ink"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Industry Updates &amp; <span className="text-gradient">Insights</span>
        </motion.h1>
        <motion.p
          className="mt-4 text-large text-ink-muted max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          News, guides, and market perspectives from the team building the Instalanes platform.
        </motion.p>
      </div>

      <div className="relative max-w-5xl mx-auto space-y-8">
        {blogPosts.map((post, index) => (
          <motion.article
            key={post.id}
            id={post.slug}
            className="scroll-mt-28 grid grid-cols-1 md:grid-cols-5 gap-6 bg-white rounded-2xl border border-gray-100 shadow-card hover:shadow-card-hover transition-shadow p-4 sm:p-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
          >
            <div className="md:col-span-2 rounded-xl overflow-hidden">
              <Image
                src={post.image}
                alt={post.title}
                width={500}
                height={340}
                className="w-full h-48 md:h-full object-cover"
              />
            </div>
            <div className="md:col-span-3 flex flex-col justify-center">
              <div className="flex items-center gap-4 text-xs text-ink-muted mb-3">
                <span className="inline-flex items-center gap-1.5 text-primary-600 font-semibold">
                  <Tag size={13} /> {post.category}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar size={13} />
                  {new Date(post.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                </span>
              </div>
              <h4 className="text-ink mb-2">{post.title}</h4>
              <p className="text-ink-muted text-small">{post.content}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
