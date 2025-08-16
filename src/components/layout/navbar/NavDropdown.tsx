"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown } from "lucide-react"
import Link from "next/link"

interface NavDropdownProps {
  label: string
  links: { label: string; href: string }[]
  mobile?: boolean
}

export default function NavDropdown({ label, links, mobile }: NavDropdownProps) {
  const [open, setOpen] = useState(false)

  return (
    <div
      className={`relative ${mobile ? "" : "group"} `}
      onMouseEnter={() => !mobile && setOpen(true)}
      onMouseLeave={() => !mobile && setOpen(false)}
    >
      {/* Dropdown Trigger */}
      <div
        className={`
          ${
            mobile
              ? "flex items-center gap-1 text-[16px] font-medium text-[#041527] px-1"
              : "h-full flex items-center gap-1 text-[16px] font-medium text-[#041527] px-1 border-b-2 transition-all duration-200"
          }
          ${!mobile && (open ? "text-blue-600 border-blue-600" : "border-transparent hover:border-blue-600 hover:text-blue-600")}
        `}
        onClick={() => mobile && setOpen((prev) => !prev)}
      >
        <motion.span whileHover={{ y: -2 }} transition={{ duration: 0.2 }}>
          {label}
        </motion.span>
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronDown size={16} />
        </motion.span>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className={`${
              mobile
                ? "flex flex-col gap-2 pl-4 mt-2"
                : "absolute left-0 mt-2 min-w-[200px] bg-white shadow-lg rounded-md p-2 border border-gray-200"
            }`}
          >
            {links.map((link, i) => (
              <Link
                key={i}
                href={link.href}
                className={`block px-3 py-2 text-sm font-normal rounded hover:bg-gray-100 transition ${
                  mobile ? "hover:bg-gray-200" : ""
                }`}
                onClick={() => mobile && setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
