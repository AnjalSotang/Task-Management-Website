import React from "react";

import Feature1 from "../../../../assets/feature3.jpg";

import { Link } from "react-router-dom";
import { FaChevronRight } from "react-icons/fa";
import { RiTeamFill } from "react-icons/ri";
import { GrIntegration } from "react-icons/gr";

const Benefits = () => {
  return (
    <div className="bg-gray-50">
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* <!-- Section Header --> */}
          <div className="text-center mb-16">
            <span className="inline-block px-3 py-1 text-sm font-semibold text-blue-600 bg-blue-100 rounded-full mb-4">
              Benefits
            </span>
            <h2 className="text-4xl font-bold text-gray-900 sm:text-5xl">
              Why teams choose CollabSpace{" "}
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-sm text-gray-600">
              Transform the way your team works with our intuitive platform{" "}
            </p>
          </div>

          {/* <!-- Benifit Grid --> */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-2 ">
            {/* <!-- Benifit 1 --> */}
            <div
              className=" relative group p-8 border border-gray-200 hover:border-blue-500
               transition-all duration-300 hover:-translate-y-2 bg-cover  h-[310px] bg-[#f2f2f2d0]
               "
            >
              <div
                className="relative z-10 flex flex-col justify-between h-full">
                 <RiTeamFill className="h-10 w-10 text-black mb-1" />

                <div className="flex flex-col gap-5 md:gap-3">
                 

                  <h1 className="text-3xl md:text-4xl font-bold text-black">
                    Boost Productivity
                  </h1>
                  <p className="text-black">
                    Reduce time spent on manual tracking and increase team
                    efficiency
                  </p>
                </div>
                <div className="flex gap-7">
                  <Link
                    to="#"
                    className="inline-flex items-center gap-1 px-4 py-2 border-2 border-gray-300
             text-sm font-medium text-gray-800 hover:text-blue-700 hover:border-blue-700 
             transition-all duration-300"
                  >
                    <span>Discover</span>
                  
                  </Link>

                  <Link
                    to="#"
                    className="inline-flex items-center text-black hover:text-blue-800 transition-colors"
                  >
                    <span className="text-sm">See How</span>

                    <FaChevronRight className="h-3 w-4 ml-1" />
                  </Link>
                </div>
              </div>
            </div>

            <div
              className=" relative group p-8 border border-gray-200 hover:border-blue-500
               transition-all duration-300 hover:-translate-y-2 bg-cover  h-[310px] bg-[#f2f2f2d0]
               "
            >
              <div
                className="relative z-10 flex flex-col justify-between h-full">
           
                <div className="flex flex-col gap-5 md:gap-3">
                 
                          <h2 className="text-black font-semibold text-sm">Secure</h2>

                  <h1 className="text-3xl mg:text-3xl lg:text-4xl font-bold text-black">
                    Enterprise-grade security and data protection
                  </h1>
                  <p className="text-black">
                    Your data remains private and protected with advanced security measures
                  </p>
                </div>
                <div className="flex gap-7">
                  <Link
                    to="#"
                    className="inline-flex items-center gap-1 px-4 py-2 border-2 border-gray-300
             text-sm font-medium text-gray-800 hover:text-blue-700 hover:border-blue-700 
             transition-all duration-300"
                  >
                    <span>Learn More</span>
                  
                  </Link>

                  <Link
                    to="#"
                    className="inline-flex items-center text-black hover:text-blue-800 transition-colors"
                  >
                    <span className="text-sm">See Details</span>

                    <FaChevronRight className="h-3 w-4 ml-1" />
                  </Link>
                </div>
              </div>
            </div>

            <div
              className=" relative group p-8 border border-gray-200 hover:border-blue-500
               transition-all duration-300 hover:-translate-y-2 bg-cover  h-[310px] bg-[#f2f2f2d0]
               "
            >
              <div
                className="relative z-10 flex flex-col justify-between h-full">
                <GrIntegration className="h-10 w-10 text-black mb-1"/>
                <div className="flex flex-col gap-5 md:gap-3">
                 

                  <h1 className="text-3xl md:text-4xl font-bold text-black">
                   Seamless integration
                  </h1>
                  <p className="text-black">
                   Connect with your favorite tools and platforms without friction
                  </p>
                </div>
                <div className="flex gap-7">
                  <Link
                    to="#"
                    className="inline-flex items-center gap-1 px-4 py-2 border-2 border-gray-300
             text-sm font-medium text-gray-800 hover:text-blue-700 hover:border-blue-700 
             transition-all duration-300"
                  >
                    <span>Explore</span>
                  
                  </Link>

                  <Link
                    to="#"
                    className="inline-flex items-center text-black hover:text-blue-800 transition-colors"
                  >
                    <span className="text-sm">View Details</span>
                    
                    <FaChevronRight className="h-3 w-4 ml-1" />
                  </Link>
                </div>
              </div>
            </div>

            {/* <!-- Benifit 4 --> */}
            <div
              className=" relative group p-8 border border-gray-200 hover:border-blue-500
               transition-all duration-300 hover:-translate-y-2 bg-cover  h-[310px]
               "
              style={{ backgroundImage: `url(${Feature1})` }}
            >
              {/* Dark overlay
              <div className="absolute inset-0 bg-black/40 rounded-xl"></div> */}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Benefits;
