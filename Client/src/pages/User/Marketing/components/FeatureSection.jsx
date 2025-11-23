import React from "react";
import HeroImage from "../../../../assets/f1.jpg";
import Feature3 from "../../../../assets/feature2.jpg";
import Feature1 from "../../../../assets/feature3.jpg";

import { Link } from "react-router-dom";
import { FaChevronRight } from "react-icons/fa";
import { HiOutlineSquare3Stack3D } from "react-icons/hi2";

const FeatureSection = () => {
  return (
    <div className="bg-brand-light">
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* <!-- Section Header --> */}
          <div className="text-center mb-16">
            <span className="inline-block px-3 py-1 text-sm font-semibold text-[#FFFF] mb-4">
              Powerful
            </span>
            <h2 className="text-4xl font-bold text-text-primary sm:text-5xl">
              Everything you need to ship{" "}
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-sm text-text-primary">
              Kanban board, timeline, automation, and more built in{" "}
            </p>
          </div>

          {/* <!-- Features Grid --> */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 ">
            <div
              className=" relative group p-8 hover:border hover:border-blue-500
               transition-all duration-300 hover:-translate-y-2 bg-cover  h-[310px] rounded
               "
              style={{ backgroundImage: `url(${HeroImage})` }}
            >
              {/* Dark overlay */}
              <div className="absolute inset-0 bg-black/40"></div>

              <div
                className="relative z-10 flex flex-col justify-between h-full
               "
              >
                <div className="flex flex-col gap-5 md:gap-3">
                  <HiOutlineSquare3Stack3D className="h-6 w-6 text-white mb-1" />

                  <h1 className="text-3xl md:text-3xl font-semibold text-white">
                    Organize work visually
                  </h1>
                  <p className="text-white">
                    Drag tasks across columns and watch your team move faster
                  </p>
                </div>

                <Link
                  to="#"
                  className="inline-flex items-center text-white hover:text-blue-800 transition-colors"
                >
                  <span className="text-sm">Discover</span>

                  <FaChevronRight className="h-3 w-4 ml-1" />
                </Link>
              </div>
            </div>

            <div
              className=" relative group p-8 hover:border hover:border-blue-500
               transition-all duration-300 hover:-translate-y-2 bg-cover  h-[310px]
               "
              style={{ backgroundImage: `url(${Feature3})` }}
            >
              {/* Dark overlay */}
              <div className="absolute inset-0 bg-black/40"></div>

              <div
                className="relative z-10 flex flex-col justify-between h-full
               "
              >
                <div className="flex flex-col gap-5 md:gap-3">
                  <HiOutlineSquare3Stack3D className="h-6 w-6 text-white mb-1" />

                  <h1 className="text-3xl md:text-3xl font-semibold text-white">
                    Plan with precision at time
                  </h1>
                  <p className="text-white">
                    Timeline views show dependencies and keep schedules honest{" "}
                  </p>
                </div>

                <Link
                  to="#"
                  className="inline-flex items-center text-white hover:text-blue-800 transition-colors"
                >
                  <span className="text-sm">Discover</span>

                  <FaChevronRight className="h-3 w-4 ml-1" />
                </Link>
              </div>
            </div>

            <div
              className=" relative group p-8 rounded hover:border hover:border-blue-500
               transition-all duration-300 hover:-translate-y-2 bg-cover  h-[310px]
               "
              style={{ backgroundImage: `url(${Feature1})` }}
            >
              {/* Dark overlay */}
              <div className="absolute inset-0 bg-black/40"></div>

              <div
                className="relative z-10 flex flex-col justify-between h-full
               "
              >
                <div className="flex flex-col gap-5 md:gap-3">
                  <HiOutlineSquare3Stack3D className="h-6 w-6 text-white mb-1" />

                  <h1 className="text-3xl md:text-3xl font-semibold text-white">
                    Advanced reporting tools{" "}
                  </h1>
                  <p className="text-white">
                    Generate insights and track team performance with detailed
                    analytics{" "}
                  </p>
                </div>

                <Link
                  to="#"
                  className="inline-flex items-center text-white hover:text-blue-800 transition-colors"
                >
                  <span className="text-sm">View reports</span>

                  <FaChevronRight className="h-3 w-4 ml-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FeatureSection;
