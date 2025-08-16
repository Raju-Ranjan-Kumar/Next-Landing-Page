"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

const blogPosts = [
  {
    id: 1,
    title: "Deliver 2024: Fostering Innovation and Impact",
    description: "Empowering legacy systems for next-generation service delivery.",
    image: "/blog1.png",
    link: "/case-studies/ai-rust-detection",
  },
  {
    id: 2,
    title: "Embracing efficiency with TMS implementation",
    description: "Empowering legacy systems for next-generation service delivery.",
    image: "/blog2.png",
    link: "/case-studies/telecom-digital",
  },
  {
    id: 3,
    title: "Freight market update: Q3 – August 2024",
    description: "Empowering legacy systems for next-generation service delivery.",
    image: "/blog3.png",
    link: "/case-studies/private-5g",
  },
  {
    id: 4,
    title: "Embracing efficiency with TMS implementation",
    description: "Empowering legacy systems for next-generation service delivery.",
    image: "/blog4.png",
    link: "/case-studies/private-5g",
  },
]

export default function IndustryUpdates() {
  return (
    <section className="py-12 sm:py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto text-center">
        {/* Header */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-gray-900 mb-2"
        >
          Industry Updates
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-subheading text-gray-600 mb-12"
        >
          Bringing You the Latest from the Industry
        </motion.p>

        {/* Blog Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {blogPosts.map((card, index) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group"
            >
              <Link href={card.link} className="block">
                <div className="bg-[#F7F8FD] hover:bg-gradient-to-br hover:from-blue-50 hover:to-indigo-100 rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 transform hover:scale-[1.02] h-full">
                  <div className="overflow-hidden">
                    <Image
                      src={card.image || "/placeholder.svg"}
                      alt={card.title}
                      width={600}
                      height={400}
                      className="w-full h-40 sm:h-48 md:h-52 object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-4 sm:p-6 text-left relative">
                    <h6 className="text-gray-900 mb-3 leading-snug group-hover:text-blue-900 transition-colors duration-300">
                      {card.title}
                    </h6>
                    <p className="text-small text-gray-700 mb-4 group-hover:text-gray-800 transition-colors duration-300">
                      {card.description}
                    </p>

                    <div className="flex items-center text-small text-blue-700 group-hover:text-blue-800 transition-all duration-300">
                      <motion.svg
                        className="w-4 h-4 mr-0 group-hover:mr-2 transition-all duration-300"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        viewBox="0 0 24 24"
                        initial={{ x: 0 }}
                        whileHover={{ x: 4 }}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </motion.svg>
                      <motion.span
                        className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-[-10px] group-hover:translate-x-0 whitespace-nowrap"
                        initial={{ width: 0 }}
                        whileHover={{ width: "auto" }}
                      >
                        Learn more
                      </motion.span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-10"
        >
          <Button variant="default" size="md" className="rounded-full group" asChild>
            <Link href="/blogs" className="inline-flex items-center">
              Read all Blogs
              <motion.svg
                className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </motion.svg>
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
