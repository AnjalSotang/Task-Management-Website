import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faTimes } from "@fortawesome/free-solid-svg-icons";
import { Link, useLocation } from "react-router-dom";
import { RiArrowDropDownLine, RiArrowDropUpLine } from "react-icons/ri";
import Resources from "./Resources";
import MobileMenu from "./MobileMenu";
import logo from '../../assets/logo.jpg'

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const location = useLocation();

  return (
    <div style={{ fontFamily: "Inter, sans-serif" }}>
      <header className="fixed top-0 left-0 right-0  bg-brand-dark shadow-sm z-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            <div className="flex w-3xl space-x-16">
              {/* Logo */}
              <Link
                to="/"
                className="flex items-center gap-2 text-text-primary cursor-pointer hover:text-blue-600 transition"
              >
                {/* Logo Image (optional) */}
                                
  {/* <div className="w-10 h-14 rounded-lg flex items-center justify-center ml-1.5">
    <img src={logo} alt="Logo" className="w-full h-full object-contain" />
  </div>  */}
 

                <span className="font-bold text-[25px]">
                  CollabWeb
                </span>
              </Link>

              {/* Desktop Navigation */}
              <nav className="hidden md:flex items-center space-x-8">
                <Link
                  to="/"
                  className="text-text-primary hover:text-blue-600 transition"
                >
                  Features
                </Link>
                <Link
                  to="/Internship"
                  className="text-text-primary hover:text-blue-600 transition"
                >
                  Solution
                </Link>
                <Link
                  to="/about"
                  className="text-text-primary hover:text-blue-600 transition"
                >
                  Pricing
                </Link>
                <button
                  onClick={() => setResourcesOpen(!resourcesOpen)}
                  className="flex items-center gap-1 text-text-primary hover:text-blue-600 transition cursor-pointer"
                >
                    Resources
                  {resourcesOpen ? (
                    <RiArrowDropUpLine className="text-3xl" />
                  ) : (
                    <RiArrowDropDownLine className="text-3xl" />
                  )}
                
                </button>
              </nav>
            </div>

            <div className="hidden md:flex gap-6">
              <Link
                to="/login"
                className="cursor-pointer py-1.5 px-4 border-2 border-gray-600 text-text-primary hover:text-blue-600 transition rounded-md"
              >
                See all articles
              </Link>

              <button className="cursor-pointer py-1.5 px-4 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">
                Sign In
              </button>
            </div>

            {/* Mobile Menu Button */}

            <button
              className="md:hidden cursor-pointer p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <FontAwesomeIcon
                icon={mobileMenuOpen ? faTimes : faBars}
                className="text-xl text-gray-700"
              />
            </button>
          </div>
        </div>

        {resourcesOpen && (
         <Resources/>
        )}

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
         <MobileMenu/>
        )}
      </header>
    </div>
  );
};

export default Navbar;
