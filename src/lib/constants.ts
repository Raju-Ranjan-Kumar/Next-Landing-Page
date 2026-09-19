export const siteConfig = {
  name: "Instalanes",
  tagline: "Transport Management System",
  description:
    "Cloud-based SaaS TMS and visibility platform for 3PLs, Shippers, LSPs, Transporters, and Carriers, enabling end-to-end efficient transportation logistics operations and collaboration.",
  email: {
    contact: "contact@instalanes.com",
    careers: "careers@instalanes.com",
  },
}

export type NavItem = {
  label: string
  href?: string
  dropdown?: { label: string; href: string; description?: string }[]
}

export const navItems: NavItem[] = [
  { label: "TMS Solutions", href: "/tms" },
  {
    label: "Resources",
    dropdown: [
      { label: "Blog", href: "/resources/blog", description: "Industry news & product updates" },
      { label: "Partners", href: "/resources/partners", description: "Our ecosystem of partners" },
    ],
  },
  { label: "Pricing", href: "/pricing" },
]

export const footerLinks = {
  company: ["About", "Careers", "Terms", "Privacy policy", "Privacy policy for DSignal App"],
  capabilities: ["Consulting", "Data analytics", "Business intelligence", "Process automation"],
  resources: ["Blogs", "Partnering", "Pricing - Get Quote", "Pay here"],
}
