import React from "react";
import HeroImage from "../../../../assets/f1.jpg";
import Feature3 from "../../../../assets/feature2.jpg";
import Feature1 from "../../../../assets/feature3.jpg";
import { SiNike } from "react-icons/si";

import { Link } from "react-router-dom";
import { FaChevronRight } from "react-icons/fa";
import { HiOutlineSquare3Stack3D } from "react-icons/hi2";

const Pricing = () => {
  return (
    <div className="bg-brand-light">
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* <!-- Section Header --> */}
          <div className="text-center mb-16">
            <span className="inline-block px-3 py-1 text-sm font-semibold text-[#FFFF] mb-4">
              Simple
            </span>
            <h2 className="text-4xl font-bold text-text-primary sm:text-5xl">
              Pick your plan{" "}
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-sm text-text-primary">
              Start free, upgrade when you need more. No credit card required.{" "}
            </p>
          </div>

          {/* <!-- Features Grid --> */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 ">
            <div
              className="hover:border hover:border-blue-500
                  transition-all duration-300 hover:-translate-y-2 bg-cover h-[450px] rounded-xl
                  bg-brand-dark flex flex-col justify-between p-5"
            >
              <div className="flex flex-col w-ful gap-5 md:gap-5 items-center">
                <h2 className="text-text-primary font-bold">Starter</h2>
                <h1 className="text-3=5xl md:text-6xl font-semibold text-white">
                  $19
                </h1>
                <h3 className="text-text-primary font-medium">per month</h3>

                <div className="self-start grid grid-cols-1 mt-3 gap-4">
                  <div className="flex items-center gap-2 pl-3">
                    <SiNike className="w-6 h-6 fill-white" />
                    <p className="text-white font-medium text-sm">
                      Up to 5 projects
                    </p>
                  </div>
                  <div className="flex items-center gap-2 pl-3">
                    <SiNike className="w-6 h-6 fill-white" />
                    <p className="text-white font-medium text-sm">
                      Up to 5 projects
                    </p>
                  </div>
                  <div className="flex items-center gap-2 pl-3">
                    <SiNike className="w-6 h-6 fill-white" />
                    <p className="text-white font-medium text-sm">
                      Up to 5 projects
                    </p>
                  </div>
                </div>
              </div>

              <Link
                to="#"
                className="inline-flex justify-center items-center bg-brand text-white px-4 py-2 rounded-md font-medium text-sm  hover:bg-blue-800 transition-colors duration-300"
              >
                <span>Discover</span>
                <FaChevronRight className="h-3 w-4 ml-1" />
              </Link>
            </div>

           <div
              className="hover:border hover:border-blue-500
                  transition-all duration-300 hover:-translate-y-2 bg-cover h-[450px] rounded-xl
                  bg-brand-dark flex flex-col justify-between p-5"
            >
              <div className="flex flex-col w-ful gap-5 md:gap-5 items-center">
                <h2 className="text-text-primary font-bold">Starter</h2>
                <h1 className="text-3=5xl md:text-6xl font-semibold text-white">
                  $19
                </h1>
                <h3 className="text-text-primary font-medium">per month</h3>

                <div className="self-start grid grid-cols-1 mt-3 gap-4">
                  <div className="flex items-center gap-2 pl-3">
                    <SiNike className="w-6 h-6 fill-white" />
                    <p className="text-white font-medium text-sm">
                      Up to 5 projects
                    </p>
                  </div>
                  <div className="flex items-center gap-2 pl-3">
                    <SiNike className="w-6 h-6 fill-white" />
                    <p className="text-white font-medium text-sm">
                      Up to 5 projects
                    </p>
                  </div>
                  <div className="flex items-center gap-2 pl-3">
                    <SiNike className="w-6 h-6 fill-white" />
                    <p className="text-white font-medium text-sm">
                      Up to 5 projects
                    </p>
                  </div>
                </div>
              </div>

              <Link
                to="#"
                className="inline-flex justify-center items-center bg-brand text-white px-4 py-2 rounded-md font-medium text-sm hover:bg-blue-800 transition-colors duration-300"
              >
                <span>Discover</span>
                <FaChevronRight className="h-3 w-4 ml-1" />
              </Link>
            </div>
            <div
              className="hover:border hover:border-blue-500
                  transition-all duration-300 hover:-translate-y-2 bg-cover h-[450px] rounded-xl
                  bg-brand-dark flex flex-col justify-between p-5"
            >
              <div className="flex flex-col w-ful gap-5 md:gap-5 items-center">
                <h2 className="text-text-primary font-bold">Starter</h2>
                <h1 className="text-3=5xl md:text-6xl font-semibold text-white">
                  $19
                </h1>
                <h3 className="text-text-primary font-medium">per month</h3>

                <div className="self-start grid grid-cols-1 mt-3 gap-4">
                  <div className="flex items-center gap-2 pl-3">
                    <SiNike className="w-6 h-6 fill-white" />
                    <p className="text-white font-medium text-sm">
                      Up to 5 projects
                    </p>
                  </div>
                  <div className="flex items-center gap-2 pl-3">
                    <SiNike className="w-6 h-6 fill-white" />
                    <p className="text-white font-medium text-sm">
                      Up to 5 projects
                    </p>
                  </div>
                  <div className="flex items-center gap-2 pl-3">
                    <SiNike className="w-6 h-6 fill-white" />
                    <p className="text-white font-medium text-sm">
                      Up to 5 projects
                    </p>
                  </div>
                </div>
              </div>

              <Link
                to="#"
                className="inline-flex justify-center items-center bg-brand text-white px-4 py-2 rounded-md font-medium text-sm  hover:bg-blue-800 transition-colors duration-300"
              >
                <span>Discover</span>
                <FaChevronRight className="h-3 w-4 ml-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Pricing;
