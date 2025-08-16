"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, ArrowRight } from "lucide-react"
import Link from "next/link"
import NavDropdown from "./NavDropdown"
import { Button } from "@/components/ui/button"

const navbarVariants = {
  hidden: { y: -100, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
}

const logoVariants = {
  hidden: { x: -50, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.6, delay: 0.2 },
  },
}

const menuItemVariants = {
  hidden: { y: -20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.4 },
  },
}

export default function Navbar() {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }

    const handleResize = () => {
      if (window.innerWidth >= 768) setMobileMenuOpen(false)
    }

    window.addEventListener("scroll", handleScroll)
    window.addEventListener("resize", handleResize)

    return () => {
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("resize", handleResize)
    }
  }, [])

  const navItems = [
    { label: "TMS Solutions", href: "/tms" },
    {
      label: "Resources",
      dropdown: [
        { label: "Blog", href: "resources/blog" },
        { label: "Partners", href: "resources/partners" },
      ],
    },
    { label: "Pricing", href: "/pricing" },
  ]

  return (
    <motion.header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur-md shadow-lg" : "bg-white shadow-sm"
      }`}
      variants={navbarVariants as any}
      initial="hidden"
      animate="visible"
    >
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <motion.div variants={logoVariants}>
          <Link href="/" className="flex items-center gap-2">
            <motion.img
              src="/logo.png"
              alt="Logo"
              className="h-8"
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ duration: 0.2 }}
            />
            <motion.h3
              className="font-medium text-2xl text-[#3761CA]"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              Instalanes
            </motion.h3>
          </Link>
        </motion.div>

        <motion.nav
          className="hidden md:flex gap-6 items-center"
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.1, delayChildren: 0.3 }}
        >
          {navItems.map((item, i) =>
            item.dropdown ? (
              <motion.div key={i} variants={menuItemVariants}>
                <NavDropdown label={item.label} links={item.dropdown} />
              </motion.div>
            ) : (
              <motion.div key={i} variants={menuItemVariants}>
                <Link
                  href={item.href}
                  className="h-full flex items-center text-[16px] text-[#041527] font-medium border-b-2 border-transparent hover:border-blue-600 hover:text-blue-600 transition px-1"
                >
                  <motion.span whileHover={{ y: -2 }} transition={{ duration: 0.2 }}>
                    {item.label}
                  </motion.span>
                </Link>
              </motion.div>
            ),
          )}
        </motion.nav>

        <motion.div
          className="hidden md:flex gap-4 items-center"
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.1, delayChildren: 0.5 }}
        >
          <motion.div variants={menuItemVariants}>
            <Button asChild variant="primary" rounded="full" fontSize={16} fontWeight="bold">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link href="/contact" className="flex items-center">
                  Contact Us <ArrowRight size={16} className="ml-2" />
                </Link>
              </motion.div>
            </Button>
          </motion.div>

          <motion.div variants={menuItemVariants}>
            <Button asChild variant="outline" rounded="full" fontSize={16} fontWeight="bold">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link href="/demo">Book a Demo</Link>
              </motion.div>
            </Button>
          </motion.div>
        </motion.div>

        <motion.button
          className="md:hidden p-2"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          animate={{ rotate: isMobileMenuOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <AnimatePresence mode="wait">
            {isMobileMenuOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <X size={24} />
              </motion.div>
            ) : (
              <motion.div
                key="menu"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Menu size={24} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white/95 backdrop-blur-md shadow-lg overflow-hidden"
          >
            <motion.div
              className="px-4 py-4 flex flex-col gap-3"
              initial="hidden"
              animate="visible"
              transition={{ staggerChildren: 0.1, delayChildren: 0.1 }}
            >
              {navItems.map((item, i) =>
                item.dropdown ? (
                  <motion.div key={i} variants={menuItemVariants}>
                    <NavDropdown label={item.label} links={item.dropdown} mobile />
                  </motion.div>
                ) : (
                  <motion.div key={i} variants={menuItemVariants}>
                    <Link
                      href={item.href}
                      className="hover:text-blue-600 transition text-[16px] font-medium text-[#041527] block py-2"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <motion.span whileHover={{ x: 5 }} transition={{ duration: 0.2 }}>
                        {item.label}
                      </motion.span>
                    </Link>
                  </motion.div>
                ),
              )}

              <motion.div variants={menuItemVariants}>
                <Button asChild variant="primary" size="lg" rounded="full">
                  <Link href="/contact" onClick={() => setMobileMenuOpen(false)} className="flex items-center">
                    Contact Us <ArrowRight size={16} className="ml-2" />
                  </Link>
                </Button>
              </motion.div>

              <motion.div variants={menuItemVariants}>
                <Button asChild variant="outline" size="lg" rounded="full">
                  <Link href="/demo" onClick={() => setMobileMenuOpen(false)}>
                    Book a Demo
                  </Link>
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
