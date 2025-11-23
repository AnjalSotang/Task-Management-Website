import React from 'react'
import { Link } from 'react-router-dom'
import { RiArrowDropDownLine, RiArrowDropUpLine } from "react-icons/ri";

const MobileMenu = () => {
  return (
    <div className="md:hidden fixed z-40 right-0 animate-slide-left">
            <div className="flex flex-col mt-2 ml-40 px-6 py-4 space-y-4 max-w-44 bg-white rounded-md shadow-md relative z-50">
              <Link
                preventScrollReset={true}
                to="/"
                onClick={() => setMobileMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                preventScrollReset={true}
                to="/Internship"
                onClick={() => setMobileMenuOpen(false)}
              >
                Solution
              </Link>
              <Link
                preventScrollReset={true}
                to="/about"
                onClick={() => setMobileMenuOpen(false)}
              >
                Pricing
              </Link>

              <Link
                preventScrollReset={true}
                to="/contact"
                className="flex items-center gap-1 text-gray-800 hover:text-blue-600 transition"
                onClick={() => setMobileMenuOpen(false)}
              >
                Resources
                <RiArrowDropDownLine className="text-2xl" />
              </Link>
              <div className="flex flex-col gap-3">
                <Link
                  to="/login"
                  className="cursor-pointer py-1.5 px-4 border-2 border-blue-200 text-gray-800 hover:text-blue-600 transition rounded-md"
                >
                  Login
                </Link>

                <button className="cursor-pointer py-1.5 px-4 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">
                  Demo
                </button>
              </div>
            </div>
          </div>
  )
}

export default React.memo(MobileMenu);
