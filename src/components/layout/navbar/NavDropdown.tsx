"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown } from "lucide-react"
import Link from "next/link"

interface NavDropdownProps {
  label: string
  links: { label: string; href: string; description?: string }[]
  mobile?: boolean
  active?: boolean
}

export default function NavDropdown({ label, links, mobile, active }: NavDropdownProps) {
  const [open, setOpen] = useState(false)

  return (
    <div
      className={`relative ${mobile ? "" : "group"} `}
      onMouseEnter={() => !mobile && setOpen(true)}
      onMouseLeave={() => !mobile && setOpen(false)}
    >
      {/* Dropdown Trigger */}
      <button
        type="button"
        className={`
          ${
            mobile
              ? "flex items-center gap-1 text-[16px] font-medium text-ink px-2 py-2.5 w-full rounded-lg hover:bg-gray-50"
              : `h-full flex items-center gap-1 text-[15px] font-medium px-3 py-2 rounded-full transition-colors ${
                  open || active ? "text-primary-600 bg-primary-50" : "text-ink/80 hover:text-primary-600"
                }`
          }
        `}
        onClick={() => mobile && setOpen((prev) => !prev)}
      >
        <motion.span whileHover={{ y: mobile ? 0 : -1 }} transition={{ duration: 0.2 }}>
          {label}
        </motion.span>
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronDown size={16} />
        </motion.span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className={`${
              mobile
                ? "flex flex-col gap-1 pl-3 mt-1"
                : "absolute left-0 mt-2 min-w-[260px] bg-white shadow-xl shadow-black/5 rounded-2xl p-2 border border-gray-100"
            }`}
          >
            {links.map((link, i) => (
              <Link
                key={i}
                href={link.href}
                className={`block px-3 py-2.5 rounded-xl transition ${
                  mobile ? "hover:bg-gray-50" : "hover:bg-primary-50 group/item"
                }`}
                onClick={() => mobile && setOpen(false)}
              >
                <span
                  className={`block text-sm font-semibold text-ink ${!mobile ? "group-hover/item:text-primary-600" : ""}`}
                >
                  {link.label}
                </span>
                {link.description && !mobile && (
                  <span className="block text-xs text-ink-muted mt-0.5">{link.description}</span>
                )}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
