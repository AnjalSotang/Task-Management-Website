import React from "react";

import Feature1 from "../../../../assets/feature3.jpg";
import { IoStar } from "react-icons/io5";
import { Link } from "react-router-dom";

const FAQs = () => {
  return (
    <div className="bg-gray-50">
      <section className="py-20 px-8">
        <div className="max-w-6xl mx-auto">
          {/* <!-- Section Header --> */}
          <div className="mb-5 ml-7 ">
            <h2 className="text-4xl font-bold text-gray-900 sm:text-5xl">
              FAQs{" "}
            </h2>
            <p className="mt-4 max-w-2xl text-gray-600">
              Find answers to the most common questions about CollabSpace and
              our project management platform.
            </p>
          </div>

          {/* <!-- Benifit Grid --> */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 ">
            {/* <!-- Test1 --> */}
            <div
              className=" relative group p-8 
                   transition-all duration-300 hover:-translate-y-2 bg-cover  h-[180px] 
                   "
            >
              <div className="relative z-10 flex flex-col gap-3 justify-between h-full">
                <h3 className="text-black font-bold">How secure is my data?</h3>
                <p className="text-black">
                  We use bank-level encryption and store all project information
                  on secure cloud servers. Your data is protected with
                  multi-factor authentication and regular security audits.
                </p>
              </div>
            </div>

            <div
              className=" relative group p-8 
                   transition-all duration-300 hover:-translate-y-2 bg-cover  h-[180px] 
                   "
            >
              <div className="relative z-10 flex flex-col gap-3 justify-between h-full">
                <h3 className="text-black font-bold">Can I cancel anytime?</h3>
                <p className="text-black">
                  Yes. Our flexible plans allow you to upgrade, downgrade, or
                  cancel your subscription at any time without long-term
                  commitments.
                </p>
              </div>
            </div>

            <div
              className=" relative group p-8
                   transition-all duration-300 hover:-translate-y-2 bg-cover  h-[180px] 
                   "
            >
              <div className="relative z-10 flex flex-col gap-3 justify-between h-full">
                <h3 className="text-black font-bold">
                  Do you offer team training?
                </h3>
                <p className="text-black">
                  We provide comprehensive onboarding resources, video
                  tutorials, and dedicated customer support to help your team
                  get started quickly and efficiently.
                </p>
              </div>
            </div>

            <div
              className=" relative group p-8
                   transition-all duration-300 hover:-translate-y-2 bg-cover  h-[180px] 
                   "
            >
              <div className="relative z-10 flex flex-col gap-3 justify-between h-full">
                <h3 className="text-black font-bold">
                  What platforms integrate?
                </h3>
                <p className="text-black">
                  CollabSpace seamlessly connects with popular tools like Slack,
                  Google Workspace, Trello, and many other productivity
                  applications to streamline your workflow.
                </p>
              </div>
            </div>

            <div
              className=" relative group p-8 
                   transition-all duration-300 hover:-translate-y-2 bg-cover  h-[180px] 
                   "
            >
              <div className="relative z-10 flex flex-col gap-3 justify-between h-full">
                <h3 className="text-black font-bold">
                  Is there a free version?{" "}
                </h3>
                <p className="text-black">
                  We offer a robust free tier for small teams with basic project
                  management features. Upgrade to unlock advanced collaboration
                  tools and unlimited projects.
                </p>
              </div>
            </div>

            <div
              className=" relative group p-8
                   transition-all duration-300 hover:-translate-y-2 bg-cover  h-[180px] 
                   "
            >
              <div className="relative z-10 flex flex-col gap-3 justify-between h-full">
                <h3 className="text-black font-bold">How fast is support? </h3>
                <p className="text-black">
                  Our support team responds within two hours during business
                  days. Premium plans include 24/7 live chat and dedicated
                  account management.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 ml-7 ">
            <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
              Need More Help?{" "}
            </h2>
            <p className="mt-4 max-w-2xl text-gray-600">
              Our team is ready to answer any additional questions you might
              have.
            </p>
            <Link
            to="#"
            className="mt-5 inline-flex bg-blue-500 rounded-md items-center gap-1 px-4 py-2 
             text-sm font-medium text-white hover:bg-blue-900
             transition-all duration-300"
          >
            <span className="font-semibold">Contact Us</span>
          </Link>
          </div>
        
        </div>
      </section>
    </div>
  );
};

export default FAQs;
