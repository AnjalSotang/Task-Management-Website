import React from 'react'

import { CiLogin } from "react-icons/ci";
import { RiLoginBoxLine } from "react-icons/ri";
import { MdOutlineContactPhone } from "react-icons/md";
import { FaArrowsToEye } from "react-icons/fa6";
import { GiMirrorMirror } from "react-icons/gi";
import { TbChartCircles } from "react-icons/tb";
import { BsQuestionSquare } from "react-icons/bs";
import { CiSearch } from "react-icons/ci";
import { RiLayout5Line } from "react-icons/ri";
import { IoIosArrowForward } from "react-icons/io";
import blog from "../../assets/blog.jpg";
import { Link } from 'react-router-dom';

const Resources = () => {
  return (
      <div className="fixed z-50 w-full bg-brand-light">
            <div className="grid grid-cols-4 max-w-6xl mx-auto relative z-50 bg-brand-light overflow-visible">
              <div className="flex flex-col px-6 py-7 space-y-4">
                <h2 className="text-black ml-3 text-sm font-bold">Product</h2>
                <Link
                  preventScrollReset={true}
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex gap-4 p-3 rounded-lg hover:bg-brand-light transition-colors"
                >
                  <CiLogin className="text-2xl" />

                  <div className="flex flex-col">
                    <h2 className="text-sm font-semibold text-gray-900">
                      Login
                    </h2>
                    <p className="text-xs text-gray-500">
                      Simple project management for teams
                    </p>
                  </div>
                </Link>

                <Link
                  preventScrollReset={true}
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex gap-4 p-3 rounded-lg hover:bg-brand-light transition-colors"
                >
                  <RiLoginBoxLine className="text-2xl" />

                  <div className="flex flex-col">
                    <h2 className="text-sm font-semibold text-gray-900">
                      Sign Up
                    </h2>
                    <p className="text-xs text-gray-500">
                      Start free trial today
                    </p>
                  </div>
                </Link>

                <Link
                  preventScrollReset={true}
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex gap-4 p-3 rounded-lg hover:bg-brand-light transition-colors"
                >
                  <MdOutlineContactPhone className="text-2xl" />

                  <div className="flex flex-col">
                    <h2 className="text-sm font-semibold text-gray-900">
                      Contact
                    </h2>
                    <p className="text-xs text-gray-500">
                      Get in touch with our team
                    </p>
                  </div>
                </Link>

                <Link
                  preventScrollReset={true}
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex gap-4 p-3 rounded-lg hover:bg-brand-light transition-colors"
                >
                  <FaArrowsToEye className="text-2xl" />

                  <div className="flex flex-col">
                    <h2 className="text-sm font-semibold text-gray-900">
                      Demo
                    </h2>
                    <p className="text-xs text-gray-500">
                      Watch product walkthrough
                    </p>
                  </div>
                </Link>
              </div>

              <div className="flex flex-col px-6 py-7 space-y-4 ">
                <h2 className="text-black ml-3 text-sm font-bold">Company</h2>
                <Link
                  preventScrollReset={true}
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex gap-4 p-3 rounded-lg hover:bg-brand-light transition-colors"
                >
                  <GiMirrorMirror className="text-2xl" />

                  <div className="flex flex-col">
                    <h2 className="text-sm font-semibold text-gray-900">
                      About
                    </h2>
                    <p className="text-xs text-gray-500">Learn our story</p>
                  </div>
                </Link>

                <Link
                  preventScrollReset={true}
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex gap-4 p-3 rounded-lg hover:bg-brand-light transition-colors"
                >
                  <TbChartCircles className="text-2xl" />

                  <div className="flex flex-col">
                    <h2 className="text-sm font-semibold text-gray-900">
                      Careers
                    </h2>
                    <p className="text-xs text-gray-500">Join our team</p>
                  </div>
                </Link>

                <Link
                  preventScrollReset={true}
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex gap-4 p-3 rounded-lg hover:bg-brand-light transition-colors"
                >
                  <BsQuestionSquare className="text-2xl" />

                  <div className="flex flex-col">
                    <h2 className="text-sm font-semibold text-gray-900">
                      Help
                    </h2>
                    <p className="text-xs text-gray-500">Support center</p>
                  </div>
                </Link>

                <Link
                  preventScrollReset={true}
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex gap-4 p-3 rounded-lg hover:bg-brand-light transition-colors"
                >
                  <CiSearch className="text-2xl" />

                  <div className="flex flex-col">
                    <h2 className="text-sm font-semibold text-gray-900">
                      Blog
                    </h2>
                    <p className="text-xs text-gray-500">Latest insights </p>
                  </div>
                </Link>
              </div>

              <div className="flex flex-col px-6 py-7 space-y-4  ">
                <h2 className="text-black ml-3 text-sm font-bold">
                  Latest From Blog
                </h2>
                <Link
                  preventScrollReset={true}
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex gap-4 p-3 rounded-lg hover:bg-brand-light transition-colors"
                >
                  <RiLayout5Line className="text-2xl" />

                  <div className="flex flex-col">
                    <h2 className="text-sm font-semibold text-gray-900">
                      Features
                    </h2>
                    <p className="text-xs text-gray-500">
                      Explore what CollabSpace offers
                    </p>
                  </div>
                </Link>

                <Link
                  preventScrollReset={true}
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex gap-4 p-3 rounded-lg hover:bg-brand-light transition-colors"
                >
                  <RiLayout5Line className="text-2xl" />

                  <div className="flex flex-col">
                    <h2 className="text-sm font-semibold text-gray-900">
                      Pricing
                    </h2>
                    <p className="text-xs text-gray-500">
                      Plans built for teams of all sizes{" "}
                    </p>
                  </div>
                </Link>

                <Link
                  preventScrollReset={true}
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex gap-4 p-3 rounded-lg hover:bg-brand-light transition-colors"
                >
                  <RiLayout5Line className="text-2xl" />

                  <div className="flex flex-col">
                    <h2 className="text-sm font-semibold text-gray-900">
                      Blog
                    </h2>
                    <p className="text-xs text-gray-500">
                      Insights and tips for better collaboration{" "}
                    </p>
                  </div>
                </Link>

                <Link
                  preventScrollReset={true}
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex gap-4 p-3 rounded-lg hover:bg-brand-light transition-colors"
                >
                  <RiLayout5Line className="text-2xl" />

                  <div className="flex flex-col">
                    <h2 className="text-sm font-semibold text-gray-900">
                      Contact{" "}
                    </h2>
                    <p className="text-xs text-gray-500">
                      Get in touch with our team{" "}
                    </p>
                  </div>
                </Link>
              </div>

              <div className="absolute top-0 left-[calc(85%-100px)] w-[600px] flex flex-col px-6 py-7 space-y-4 z-50 bg-brand-dark">
                <h2 className="text-black ml-3 text-sm font-bold">
                  Latest from our blog
                </h2>
                {/* Image container */}
                <div className="w-60 h-34 overflow-hidden rounded-lg">
                  <img
                    src={blog}
                    alt="Blog feature"
                    className="w-full h-full object-center object-cover"
                  />
                </div>
                <div className="flex flex-col gap-2 pl-3">
                  <h2 className="text-md font-semibold text-gray-900">
                    Streamline your workflow{" "}
                  </h2>
                  <p className="text-xs text-gray-500">
                    Discover productivity tips for modern teams{" "}
                  </p>
                </div>

                <Link
                  preventScrollReset={true}
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="underline text-md  pl-3 text-gray-900"
                >
                  Read More
                </Link>

                <Link
                  preventScrollReset={true}
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center text-md font-semibold text-gray-900 gap-2 p-3"
                >
                  See Articles
                  <IoIosArrowForward className="text-xl" />
                </Link>
              </div>
            </div>
          </div>
  )
}

export default React.memo(Resources)
