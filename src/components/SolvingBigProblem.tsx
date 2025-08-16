"use client"

import Image from "next/image"

export default function BigChallengeSection() {
  return (
    <section
      className="py-12 sm:py-20 px-4"
      style={{
        background: "linear-gradient(180deg, rgba(196, 224, 254, 0.4) 0%, #D8D2FF 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500">
            Solving the Big Challenge
          </h2>

          <h4 className="mb-4 text-[#1D1D1D]">Simplifying The Complex Manual Chaos, Digitally</h4>
        </div>

        {/* Card 1 - Challenge Section */}
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-10 mb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            {/* Text Content */}
            <div>
              <h5 className="mb-4">What Supply Chain Leaders Want?</h5>
              <p className="text-gray-700 mb-4">
                Efficient and visible supply chain management is the goal of every business leader. Having a clear
                understanding of the supply chain and being able to track it in real-time is critical for running a
                successful operation and expanding the business.
              </p>

              <h5 className="mb-2">The Challenge</h5>

              <p className="text-gray-700">
                However, managing the supply chain and maintaining visibility across all teams, systems, documents, and
                process handoffs is extremely complex. Organizations are still relying on emails and phone calls to
                manage and track. This leads to a complex way of working, additional logistics costs, poor experience,
                and low operational control.
              </p>
            </div>

            {/* Image */}
            <div>
              <Image
                src="/supplyChain.png"
                alt="Supply Chain Diagram"
                width={600}
                height={400}
                className="w-full h-auto rounded-md"
                priority
              />
            </div>
          </div>
        </div>

        {/* Card 2 - Digital Solution */}
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            {/* Image */}
            <div>
              <Image
                src="/digitalSolution.png"
                alt="Instalanes TMS Summary"
                width={600}
                height={400}
                className="w-full h-[350px] object-contain rounded-md"
                priority
              />
            </div>

            {/* Text Content */}
            <div>
              <h5 className="mb-4">The Digital Solution</h5>
              <p className="text-gray-700">
                Currently, there is a need to have an impactful global platform that is easy, smart, and accessible by
                the masses that keeps everyone on the same page.
                <br />
                <br />
                Instalanes platform enhances the ability of supply chain leaders and their teams to make transportation
                logistics a competitive advantage. With the value proposition offered, your teams can deliver real
                impact on business outcomes
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
