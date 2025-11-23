import React from "react";
import { IoMdMail } from "react-icons/io";


const Footer = () => {
  return (
    <footer className="w-full">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between flex-col py-14 gap-14 lg:gap-20 min-[1124px]:flex-row">
          <div className="block  xl:max-w-lg">
            <a
              href="https://pagedone.io/"
              className="flex justify-center min-[1124px]:justify-start mb-4"
            >
              <h1 className="text-2xl font-bold text-gray-900">CollabWeb</h1>
            </a>
            <p className="text-sm text-gray-500 mb-9 text-center min-[1124px]:text-left">
             Stay informed about CollabSpace features and product updates.{" "}
            </p>
            <div className="relative lg:flex-row gap-3 flex-col flex items-center justify-between max-[1124px]:max-w-2xl max-[1124px]:mx-auto ">
              <span className="absolute left-5 top-2.5 lg:top-3.5">
                <IoMdMail className=" text-brand h-[30px] w-[20px]"/>
              </span>
              <input
                type="text"
                name="email"
                className="py-3 px-5 h-14 pl-14 border border-gray-300 rounded-xl text-lg text-gray-900 placeholder:text-gray-400 focus:outline-none flex-1 w-full "
                placeholder="Contact"
              />
              <button
                type="submit"
                className="h-14 py-3.5 px-7 bg-indigo-600 transition-all duration-500 shadow-md rounded-xl text-white font-semibold hover:bg-indigo-700"
              >
                Subscribe
              </button>
            </div>
          </div>
          <div className="flex flex-col items-center sm:items-start min-[530px]:flex-row max-[1124px]:w-full max-[1124px]:justify-between gap-12 xl:gap-24 max-[1124px]:max-w-2xl max-[1124px]:mx-auto">
            <div className="block">
              <h4 className="text-1xl text-gray-900 font-medium mb-7 whitespace-nowrap">
                Quick Links
              </h4>
              <ul className="grid gap-4 text-center lg:text-left">
                <li>
                  <a
                    href="javascript:;"
                    className="text-sm text-gray-600 hover:text-gray-900"
                  >
                    Product
                  </a>
                </li>
                <li>
                  <a
                    href="javascript:;"
                    className="text-sm text-gray-600 hover:text-gray-900"
                  >
                    Solutions
                  </a>
                </li>
                <li>
                  <a
                    href="javascript:;"
                    className="text-sml text-gray-600 hover:text-gray-900"
                  >
                    Pricing
                  </a>
                </li>
                <li>
                  <a
                    href="javascript:;"
                    className="text-sm text-gray-600 hover:text-gray-900"
                  >
                    Support
                  </a>
                </li>
                <li>
                  <a
                    href="javascript:;"
                    className="text-sm text-gray-600 hover:text-gray-900"
                  >
                    Resources
                  </a>
                </li>
              </ul>
            </div>
            <div className="block">
              <h4 className="text-1xl whitespace-nowrap text-gray-900 font-medium mb-7 text-center lg:text-left">
                Company
              </h4>
              <ul className="grid gap-4 text-center lg:text-left">
                <li>
                  <a
                    href="javascript:;"
                    className="text-sm text-gray-600 hover:text-gray-900"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="javascript:;"
                    className="text-sm text-gray-600 hover:text-gray-900"
                  >
                    Careers
                  </a>
                </li>
                <li>
                  <a
                    href="javascript:;"
                    className="text-sm text-gray-600 hover:text-gray-900"
                  >
                    Press
                  </a>
                </li>
                <li>
                  <a
                    href="javascript:;"
                    className="text-sm text-gray-600 hover:text-gray-900"
                  >
                    Contact
                  </a>
                </li>
                         <li>
                  <a
                    href="javascript:;"
                    className="text-sm text-gray-600 hover:text-gray-900"
                  >
                    Blog
                  </a>
                </li>
              </ul>
            </div>
            <div className="block">
              <h4 className="text-1xl whitespace-nowrap text-gray-900 font-medium mb-7 text-center lg:text-left">
               Connect with us
              </h4>
              <ul className="grid gap-4 text-center lg:text-left">
                <li>
                  <a
                    href="javascript:;"
                    className="text-sm text-gray-600 hover:text-gray-900"
                  >
                    Facebook
                  </a>
                </li>
                <li>
                  <a
                    href="javascript:;"
                    className="text-sm text-gray-600 hover:text-gray-900"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="javascript:;"
                    className="text-sm text-gray-600 hover:text-gray-900"
                  >
                    x
                  </a>
                </li>
                <li>
                  <a
                    href="javascript:;"
                    className="text-sm text-gray-600 hover:text-gray-900"
                  >
                    LinkedIn
                  </a>
                </li>
                 <li>
                  <a
                    href="javascript:;"
                    className="text-sm text-gray-600 hover:text-gray-900"
                  >
                    Youtube
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="py-9 border-t border-gray-200">
          <div className="flex items-center justify-center flex-col gap-8 lg:gap-0 sm:flex-row sm:justify-between">
            <span className="text-sm text-gray-500 ">
              © <a href="https://pagedone.io/">CollabSpace</a> 2024. All rights
              reserved.
            </span>
            <div className="flex  space-x-6 sm:justify-center ">
              <a
                href="javascript:;"
                className="group flex justify-center items-center text-sm text-gray-600 hover:text-gray-900"
              >
                Privacy Policy
              </a>
                <a
                href="javascript:;"
                className="group flex justify-center items-center text-sm text-gray-600 hover:text-gray-900"
              >
                Terms of service
              </a>
          <a
                href="javascript:;"
                className="group flex justify-center items-center text-sm text-gray-600 hover:text-gray-900"
              >
                Cookies settings
              </a>
        
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
