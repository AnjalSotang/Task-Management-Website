import React from "react";

import Feature1 from "../../../../assets/feature3.jpg";
import { IoStar } from "react-icons/io5";


const Testimonials = () => {
  return (
    <div className="bg-gray-50">
      <section className="py-20 px-8">
        <div className="max-w-6xl mx-auto">
          {/* <!-- Section Header --> */}
          <div className="text-center mb-16">
            <span className="inline-block px-3 py-1 text-sm font-semibold text-blue-600 bg-blue-100 rounded-full mb-4">
              Testimonials
            </span>
            <h2 className="text-4xl font-bold text-gray-900 sm:text-5xl">
              What our customers say{" "}
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-sm text-gray-600">
              Real teams sharing their CollabSpace experience{" "}
            </p>
          </div>

          {/* <!-- Benifit Grid --> */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 ">
            {/* <!-- Test1 --> */}
            <div
              className=" relative group p-8 border border-gray-200 hover:border-blue-500
               transition-all duration-300 hover:-translate-y-2 bg-cover  h-[250px] bg-[#f2f2f2d0]
               "
            >
              <div className="relative z-10 flex flex-col justify-between h-full">
                <div className="flex gap-2">
                  <IoStar className="h-4 w-4" />
                  <IoStar className="h-4 w-4" />
                  <IoStar className="h-4 w-4" />
                  <IoStar className="h-4 w-4" />
                  <IoStar className="h-4 w-4" />
                </div>

                <p className="text-black">
                  CollabSpace transformed how we manage complex projects across
                  multiple teams.
                </p>
                <div className="flex gap-7">
                  <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-gray-300">
                    <img
                      src={Feature1}
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-bold">Anjal Rai</p>
                    <p className="text-sm font-normal">CTO, TechInnovate</p>
                  </div>
                </div>
              </div>
            </div>
              {/* <!-- Test1 --> */}
            <div
              className=" relative group p-8 border border-gray-200 hover:border-blue-500
               transition-all duration-300 hover:-translate-y-2 bg-cover  h-[250px] bg-[#f2f2f2d0]
               "
            >
              <div className="relative z-10 flex flex-col justify-between h-full">
                <div className="flex gap-2">
                  <IoStar className="h-4 w-4" />
                  <IoStar className="h-4 w-4" />
                  <IoStar className="h-4 w-4" />
                  <IoStar className="h-4 w-4" />
                  <IoStar className="h-4 w-4" />
                </div>

                <p className="text-black">
                  Our productivity increased by 40% after implementing CollabSpace.
                </p>
                <div className="flex gap-7">
                  <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-gray-300">
                    <img
                      src={Feature1}
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-bold">Sidhartha Shrestha</p>
                    <p className="text-sm font-normal">Operations Director, GlobalSolutions</p>
                  </div>
                </div>
              </div>
            </div>

  {/* <!-- Test1 --> */}
            <div
              className=" relative group p-8 border border-gray-200 hover:border-blue-500
               transition-all duration-300 hover:-translate-y-2 bg-cover  h-[250px] bg-[#f2f2f2d0]
               "
            >
              <div className="relative z-10 flex flex-col justify-between h-full">
                <div className="flex gap-2">
                  <IoStar className="h-4 w-4" />
                  <IoStar className="h-4 w-4" />
                  <IoStar className="h-4 w-4" />
                  <IoStar className="h-4 w-4" />
                  <IoStar className="h-4 w-4" />
                </div>

                <p className="text-black">
                  The intuitive interface made onboarding our team seamless and quick.
                </p>
                <div className="flex gap-7">
                  <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-gray-300">
                    <img
                      src={Feature1}
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-bold">Shaolin Rai</p>
                    <p className="text-sm font-normal">Project Manager, CreativeSpark</p>
                  </div>
                </div>
              </div>
            </div>

            
          </div>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;
