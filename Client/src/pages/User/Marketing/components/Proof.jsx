import React from "react";
import Price from "../../../../assets/HeroImage.jpg";


const Proof = () => {
  return (
    <div className="bg-[#D8D9D9]">
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* <!-- Section Header --> */}
          <div className="text-center mb-16">
            <span className="inline-block px-3 py-1 text-sm font-bold rounded-full mb-2">
              Proven
            </span>
            <h2 className="text-4xl font-semibold text-gray-900 sm:text-5xl">
              Trusted by teams worldwide{" "}
            </h2>
            <p className="mt-5 max-w-2xl mx-auto text-sm text-gray-600">
              Choose the right workspace solution{" "}
            </p>
          </div>

          {/* <!-- Benifit Grid --> */}
          <div className="grid grid-cols-1 gap-10 md:gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-2">
            {/* <!-- Benifit 1 --> */}
              <div className="relative flex flex-col justify-center gap-7 h-full text-center">
                <div className="flex flex-col md:gap-3 bg-[#f2f2f2d0] rounded py-5">
                  <h1 className="text-3xl md:text-7xl font-semibold text-black">
                    50K {" "}
                  </h1>
                  <h3 className="font-semibold">Active teams collaborating</h3>
                </div>

                <div className="flex flex-col md:gap-3 bg-[#f2f2f2d0] rounded py-5">
                  <h1 className="text-3xl md:text-7xl font-semibold text-black">
                    2M {" "}
                  </h1>
                  <h3 className="font-semibold">Tasks completed every month</h3>
                </div>

                <div className="flex flex-col md:gap-3 bg-[#f2f2f2d0] rounded py-5">
                  <h1 className="text-3xl md:text-7xl font-semibold text-black">
                    99% {" "}
                  </h1>
                  <h3 className="font-semibold">Uptime you can depen on</h3>
                </div>
              </div>
           

            {/* <!-- Benifit 4 --> */}
            <div className="lg:col-span-2 h-[500px] overflow-hidden">
              <img src={Price} alt="" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Proof;
