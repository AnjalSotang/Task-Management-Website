import React from "react";
import { FaChevronRight } from "react-icons/fa";
import { Link } from "react-router-dom";
import Price from "../../../../assets/pricing.jpg";


const HeroSection = () => {
  return (
    <>
        <div className="bg-brand-dark">
          <section className="py-20 px-4 sm:px-6 lg:px-8 lg:mt-20">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 gap-0 md:grid-cols-2 lg:grid-cols-2">
                <div
                  className=" relative group p-8 bg-brand-light h-[500px] 
                   "
                >
                  <div className="relative z-10 flex flex-col justify-center gap-7 h-full">
                    <div className="flex flex-col md:gap-3">
                     <h1 className="text-4xl font-semibold text-text-primary sm:text-5xl dark:text-white">
        Work together, 
        ship faster
      </h1>
                    </div>
    
                     <p className="text-base text-pretty text-text-primary sm:text-md/relaxed dark:text-gray-200">
       CollabSpace brings your team's work into focus. Manage projects, track tasks, and collaborate in real time without the noise.
      </p>
                    <div className="flex gap-7">
                      <Link
                        to="#"
                        className="inline-flex items-center gap-1 px-4 py-2 bg-brand border-2 border-brand
                 text-sm font-medium text-text-primary hover:bg-indigo-700 
               rounded"
                      >
                        <span className="font-semibold">Discover</span>
                      </Link>
    
                      <Link
                        to="#"
                        className="inline-flex items-center rounded border px-4 py-2 text-text-primary border-text-secondary transition-colors hover:bg-gray-50 hover:text-gray-900"
                      >
                        <span className="text-sm font-semibold">See How</span>
    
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
    </>
  );
};

export default HeroSection;
