import React from "react";
import Price from "../../../../assets/pricing.jpg";

import { Link } from "react-router-dom";
import { FaChevronRight } from "react-icons/fa";

const Story = () => {
  return (
    <div className="">
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* <!-- Benifit Grid --> */}
          <div className="grid grid-cols-1 gap-0 md:grid-cols-2 lg:grid-cols-2">
            {/* <!-- Benifit 1 --> */}
            <div
              className=" relative group p-8 bg-gray-50 h-[500px] 
               "
            >
              <div className="relative z-10 flex flex-col justify-center gap-7 h-full">
                <div className="flex flex-col md:gap-3">
                  <h2 className="font-semibold">Our story</h2>
                  <h1 className="text-3xl md:text-4xl font-bold text-black">
                    Building better collaboration tools for modern teams{" "}
                  </h1>
                </div>

                <p className="text-black">
                  CollabSpace was born from the frustration of complex project
                  management tools. We believe in simplicity, efficiency, and
                  human-centered design.
                </p>
                <div className="flex gap-7">
                  <Link
                    to="#"
                    className="inline-flex items-center gap-1 px-4 py-2 border-2 border-gray-300
             text-sm font-medium text-gray-800 hover:text-blue-700 hover:border-blue-700 
             transition-all duration-300"
                  >
                    <span className="font-semibold">Learn More</span>
                  </Link>

                  <Link
                    to="#"
                    className="inline-flex items-center text-black hover:text-blue-800 transition-colors"
                  >
                    <span className="text-sm font-semibold">Our Mission</span>

                    <FaChevronRight className="h-3 w-4 ml-1" />
                  </Link>
                </div>
              </div>
            </div>

            {/* <!-- Benifit 4 --> */}
            <div className="h-[500px] overflow-hidden">
              <img src={Price} alt="" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Story;
