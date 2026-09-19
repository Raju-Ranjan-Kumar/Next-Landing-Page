"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence, type Variants } from "framer-motion"
import { Menu, X, ArrowRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import NavDropdown from "./NavDropdown"
import { Button } from "@/components/ui/button"
import { navItems } from "@/lib/constants"

const navbarVariants: Variants = {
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
  const pathname = usePathname()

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

  useEffect(() => {
    setMobileMenuOpen(false)
  }, [pathname])

  const isActive = (href?: string) => !!href && (href === "/" ? pathname === "/" : pathname.startsWith(href))

  return (
    <motion.header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/80 backdrop-blur-xl shadow-[0_1px_0_0_rgba(15,23,42,0.06)]" : "bg-white/95"
      }`}
      variants={navbarVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex justify-between items-center">
        <motion.div variants={logoVariants}>
          <Link href="/" className="flex items-center gap-2">
            <motion.div whileHover={{ scale: 1.08, rotate: 3 }} transition={{ duration: 0.2 }}>
              <Image src="/logo.png" alt="Instalanes logo" width={32} height={32} className="h-8 w-auto" priority />
            </motion.div>
            <motion.h3
              className="font-semibold text-xl sm:text-2xl text-ink tracking-tight"
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.2 }}
            >
              Instalanes
            </motion.h3>
          </Link>
        </motion.div>

        <motion.nav
          className="hidden md:flex gap-1 items-center"
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.1, delayChildren: 0.3 }}
        >
          {navItems.map((item, i) =>
            item.dropdown ? (
              <motion.div key={i} variants={menuItemVariants}>
                <NavDropdown label={item.label} links={item.dropdown} active={item.dropdown.some((l) => isActive(l.href))} />
              </motion.div>
            ) : (
              <motion.div key={i} variants={menuItemVariants}>
                <Link
                  href={item.href!}
                  className={`relative h-full flex items-center text-[15px] font-medium px-3 py-2 rounded-full transition-colors ${
                    isActive(item.href) ? "text-primary-600" : "text-ink/80 hover:text-primary-600"
                  }`}
                >
                  <motion.span whileHover={{ y: -1 }} transition={{ duration: 0.2 }} className="relative z-10">
                    {item.label}
                  </motion.span>
                  {isActive(item.href) && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-primary-50"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                </Link>
              </motion.div>
            ),
          )}
        </motion.nav>

        <motion.div
          className="hidden md:flex gap-3 items-center"
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.1, delayChildren: 0.5 }}
        >
          <motion.div variants={menuItemVariants}>
            <Button asChild variant="outline" rounded="full" fontSize={15} fontWeight="semibold">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link href="/contact" className="flex items-center">
                  Contact Us
                </Link>
              </motion.div>
            </Button>
          </motion.div>

          <motion.div variants={menuItemVariants}>
            <Button asChild variant="primary" rounded="full" fontSize={15} fontWeight="semibold" className="shadow-glow">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link href="/demo" className="flex items-center">
                  Book a Demo <ArrowRight size={16} className="ml-1.5" />
                </Link>
              </motion.div>
            </Button>
          </motion.div>
        </motion.div>

        <motion.button
          className="md:hidden p-2 rounded-lg text-ink"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          aria-label="Toggle menu"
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
            className="md:hidden bg-white/95 backdrop-blur-xl shadow-lg overflow-hidden border-t border-gray-100"
          >
            <motion.div
              className="px-4 py-4 flex flex-col gap-1"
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
                      href={item.href!}
                      className={`transition text-[16px] font-medium block py-2.5 px-2 rounded-lg ${
                        isActive(item.href) ? "text-primary-600 bg-primary-50" : "text-ink hover:text-primary-600 hover:bg-gray-50"
                      }`}
                    >
                      <motion.span whileHover={{ x: 5 }} transition={{ duration: 0.2 }}>
                        {item.label}
                      </motion.span>
                    </Link>
                  </motion.div>
                ),
              )}

              <div className="flex flex-col gap-3 mt-3 pt-3 border-t border-gray-100">
                <motion.div variants={menuItemVariants}>
                  <Button asChild variant="outline" size="lg" rounded="full" className="w-full">
                    <Link href="/contact" className="flex items-center justify-center">
                      Contact Us
                    </Link>
                  </Button>
                </motion.div>

                <motion.div variants={menuItemVariants}>
                  <Button asChild variant="primary" size="lg" rounded="full" className="w-full">
                    <Link href="/demo" className="flex items-center justify-center">
                      Book a Demo <ArrowRight size={16} className="ml-2" />
                    </Link>
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
