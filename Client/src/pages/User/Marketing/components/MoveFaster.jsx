import React from "react";
import Price from "../../../../assets/move.jpg";

import { Link } from "react-router-dom";
import { FaChevronRight } from "react-icons/fa";

const MoveFaster = () => {
  return (
    <div className="bg-[#F2F2F2]">
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex flex-col gap-7 items-center">
              <h2 className="text-4xl font-bold text-gray-900 sm:text-5xl">
                Ready to move faster?{" "}
              </h2>
              <p className="max-w-2xl mx-auto text-sm">
                Join thousands of teams shipping better work. No setup required.{" "}
              </p>
              <div className="flex gap-7">
                <Link
                  to="#"
                  className="inline-flex items-center gap-1 px-4 py-2 bg-brand border-2 border-brand
                             text-sm font-medium text-text-primary hover:bg-indigo-700 
                           rounded"
                >
                  <span className="font-semibold">Start now</span>
                </Link>

                <Link
                  to="#"
                  className="inline-flex items-center rounded border px-4 py-2 text-black border-text-secondary transition-colors hover:bg-gray-50 hover:text-gray-900"
                >
                  <span className="text-sm font-semibold">See Demo</span>

                  <FaChevronRight className="h-3 w-4 ml-1" />
                </Link>
              </div>
            </div>
          </div>
          {/* <!-- Benifit Grid --> */}
          <div className="overflow-hidden h-[600px] rounded-md">
            <img src={Price} alt="" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default MoveFaster;
