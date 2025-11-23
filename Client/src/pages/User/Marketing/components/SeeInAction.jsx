import React from 'react'
import Price from "../../../../assets/pricing.jpg";
import f1 from "../../../../assets/f1.jpg"
import f2 from "../../../../assets/f2.jpg"

import { Link } from "react-router-dom";
import { FaChevronRight } from "react-icons/fa";

const SeeInAction = () => {
  return (
        <div className="bg-[#F2F2F2]">
      <section className="py-20 px-4 sm:px-6 lg:px-8">
         <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 sm:text-5xl">
              See it in action {" "}
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-sm text-gray-600">
              Dashboard, Kanban boards, and timelines all in one place.{" "}
            </p>
          </div>
        <div className="max-w-6xl mx-auto">
          {/* <!-- Benifit Grid --> */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:grid-cols-3">
            {/* <!-- Benifit 1 --> */}
             <div className="h-[400px] overflow-hidden">
              <img src={Price} alt="" className="w-full h-full object-cover" />
            </div>
             <div className="h-[400px] overflow-hidden">
              <img src={f1} alt="" className="w-full h-full object-cover" />
            </div>

            {/* <!-- Benifit 4 --> */}
            <div className="h-[400px] overflow-hidden">
              <img src={f2} alt="" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default SeeInAction
