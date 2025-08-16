"use client"

import Image from "next/image"

export default function InstalanesTms() {
  return (
    <section className="py-12 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col-reverse md:flex-row items-center justify-between gap-12">
        {/* Left Content */}
        <div className="max-w-xl text-left">
          <h2 className="text-[#1D1D1D] mb-4">INSTALANES TMS</h2>
          <p className="text-large text-[#585858]">
            Simplify and digitize FCL, FTL, PTL, ODC, and warehouse shipments with a unified TMS for Shippers, Carriers,
            3PLs, and LSPs.
          </p>
        </div>

        {/* Right Image */}
        <div className="w-full max-w-md md:max-w-lg lg:max-w-xl">
          <Image
            src="/instalanesTms.png"
            alt="Instalanes TMS Diagram"
            width={600}
            height={400}
            className="w-full h-[320px] object-contain"
            priority
          />
        </div>
      </div>
    </section>
  )
}
