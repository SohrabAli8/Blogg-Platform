import React from "react";
import { Link } from "react-router-dom";
import Logo from "../Logo";

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 shadow-lg">
      <div className="mx-auto px-8 py-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          
          {/* Logo + copyright */}
          <div className="lg:col-span-5">
           
            <p className="text-sm text-gray-400 leading-relaxed">
              &copy; {new Date().getFullYear()} DevUI.  
              <br />
              All rights reserved.
            </p>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-wider text-gray-200">
              Company
            </h3>
            <ul className="space-y-3">
              {["Features", "Pricing", "Affiliate Program", "Press Kit"].map(
                (item) => (
                  <li key={item}>
                    <Link
                      to="/"
                      className="hover:text-white transition-colors duration-200"
                    >
                      {item}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Support */}
          <div className="lg:col-span-2">
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-wider text-gray-200">
              Support
            </h3>
            <ul className="space-y-3">
              {["Account", "Help", "Contact Us", "Customer Support"].map(
                (item) => (
                  <li key={item}>
                    <Link
                      to="/"
                      className="hover:text-white transition-colors duration-200"
                    >
                      {item}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Legal */}
          <div className="lg:col-span-3">
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-wider text-gray-200">
              Legal
            </h3>
            <ul className="space-y-3">
              {["Terms & Conditions", "Privacy Policy", "Licensing"].map(
                (item) => (
                  <li key={item}>
                    <Link
                      to="/"
                      className="hover:text-white transition-colors duration-200"
                    >
                      {item}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 border-t border-gray-700 pt-6 text-center text-sm text-gray-500">
          Built with ❤️ using React & Tailwind CSS
        </div>
      </div>
    </footer>
  );
}

export default Footer;
