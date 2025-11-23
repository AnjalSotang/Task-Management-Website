import React from "react";
import Price from "../../../../assets/cta.jpg";

import { Link } from "react-router-dom";
import { FaChevronRight } from "react-icons/fa";

const JoinBeta = () => {
  return (
    <div className="bg-white">
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex flex-col gap-7 items-center">
              <h2 className="text-4xl font-bold text-gray-900 sm:text-5xl">
                Join the beta{" "}
              </h2>
              <p className="max-w-2xl mx-auto text-sm">
                Get early access to new features and shape the future of
                CollabSpace.{" "}
              </p>
              <div className="flex flex-col gap-2">
                {/* Top row */}
                <div className="flex items-center gap-4">
                  <input
                    type="text"
                    placeholder="Enter your email"
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:border-brand"
                  />

                  <button className="px-4 py-2 bg-brand border-2 border-brand text-sm font-medium text-white rounded-md hover:bg-indigo-700 transition">
                    Start now
                  </button>
                </div>

                {/* Bottom small text */}
                <p className="text-xs text-gray-500">
                  We respect your inbox. Unsubscribe anytime.
                </p>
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

export default JoinBeta;
