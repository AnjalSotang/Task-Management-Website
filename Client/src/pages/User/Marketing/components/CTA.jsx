import React from 'react'
import HeroImage from "../../../../assets/cttaa.jpg";
import { Link } from 'react-router-dom';

const CTA = () => {
  return (
    <section className="py-16 bg-[#F2F2F2]">
  <div className="max-w-6xl mx-auto px-4 ">
    <div className="rounded-2xl p-8 md:p-12 flex flex-col items-center text-center
      bg-cover bg-center bg-no-repeat relative overflow-hidden"
    style={{ backgroundImage: `url(${HeroImage})` }}
    >
        {/* Overlay */}
  <div className="absolute inset-0 bg-black/40"></div>

  {/* Contain */}
    <div className='relative z-10'>
       <h2 className="text-4xl font-bold mb-4 text-white">Stay in the loop</h2>
      <p className="mb-6 text-white">
        Get updates on new features, tips, and stories from teams using CollabSpace.
      </p>
        <div className="flex flex-col gap-2">
  {/* Top row */}
  <div className="flex items-center gap-4">
    <input
      type="text"
      placeholder="Enter your email"
      className="flex-1 px-4 py-2 border placeholder-gray-300 border-gray-300 rounded-md text-sm focus:outline-none focus:border-brand"
    />

    <button
      className="px-4 py-2 bg-brand border-2 border-brand text-sm font-medium text-white rounded-md hover:bg-indigo-700 transition"
    >
      Start now
    </button>
  </div>

  {/* Bottom small text */}
  <p className="text-left text-xs text-gray-300">
    We respect your inbox. Unsubscribe anytime.
  </p>
</div>
</div> 
    </div>
  </div>
  </section>
  )
}

export default CTA
