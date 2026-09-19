export type BlogPost = {
  id: number
  slug: string
  title: string
  description: string
  content: string
  image: string
  category: string
  date: string
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    slug: "deliver-2024",
    title: "Deliver 2024: Fostering Innovation and Impact",
    description: "How the Instalanes platform is powering the next wave of digital freight collaboration.",
    content:
      "This year's Deliver conference put a spotlight on how digital-first TMS platforms are reshaping the way shippers, carriers, and 3PLs collaborate. From real-time visibility to automated exception handling, the throughline was clear: legacy, email-driven workflows are being replaced by connected, data-rich networks.",
    image: "/blog1.png",
    category: "Product",
    date: "2024-11-12",
  },
  {
    id: 2,
    slug: "tms-implementation",
    title: "Embracing Efficiency With TMS Implementation",
    description: "A practical playbook for shippers and carriers rolling out a unified TMS.",
    content:
      "Rolling out a Transport Management System touches every team — operations, finance, and drivers alike. A phased implementation, starting with your highest-volume lanes, keeps change manageable while surfacing quick wins in tracking accuracy and settlement speed.",
    image: "/blog2.png",
    category: "Guides",
    date: "2024-10-02",
  },
  {
    id: 3,
    slug: "freight-market-q3",
    title: "Freight Market Update: Q3 – August 2024",
    description: "Rates, capacity, and demand trends shaping the logistics market this quarter.",
    content:
      "Capacity tightened across key FTL lanes in Q3 while spot rates trended upward heading into peak season. Shippers with real-time visibility into carrier performance were better positioned to lock in capacity ahead of the curve.",
    image: "/blog3.png",
    category: "Market Insights",
    date: "2024-08-20",
  },
  {
    id: 4,
    slug: "control-tower-visibility",
    title: "Building a Control Tower for End-to-End Visibility",
    description: "Why real-time exception management is the new baseline for supply chain leaders.",
    content:
      "A control tower isn't just a dashboard — it's a discipline. Combining live shipment data, rule-based alerts, and exception workflows lets teams move from reactive firefighting to proactive network management.",
    image: "/blog4.png",
    category: "Operations",
    date: "2024-07-05",
  },
]
