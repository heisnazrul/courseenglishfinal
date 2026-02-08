"use client";

import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebookF, faInstagram, faLinkedinIn, faTwitter } from "@fortawesome/free-brands-svg-icons";
import { faRobot, faPaperPlane } from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const year = new Date().getFullYear();

  const submit = (e) => {
    e.preventDefault();
  };

  const linkCls =
    "block py-1.5 text-gray-300 hover:text-white focus:text-white transition-colors";

  const socialBtn =
    "flex h-20 w-20 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition";

  return (
    <footer className="bg-[#0f2230] text-white">
      <div className="px-4 md:px-10 xl:px-20 2xl:px-40 py-14">
        <div className="hidden md:flex gap-10 justify-between">
          <div className="w-2/8">
            <h3 className="mb-6 text-2xl font-semibold">Stay in the loop</h3>
            <form onSubmit={submit} className="">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full rounded-full mb-6 bg-white px-5 py-3 text-gray-900 placeholder-gray-400 outline-none focus:ring-2 focus:ring-sky-400"
                required
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#5b96d1] px-6 py-3 text-white hover:bg-[#4f89c3] focus:outline-none focus:ring-2 focus:ring-[#5b96d1]/40"
              >
                <FontAwesomeIcon icon={faPaperPlane} className="text-sm" />
                <span>Subscribe</span>
              </button>
            </form>
          </div>

          <div className="w-1/8">
            <h4 className="mb-4 text-xl font-semibold">Programs</h4>
            <ul className="text-sm leading-7">
              <li>
                <Link href="#" className={linkCls}>
                  Language Institutes
                </Link>
              </li>
              <li>
                <Link href="#" className={linkCls}>
                  Summer Programs
                </Link>
              </li>
              <li>
                <Link href="#" className={linkCls}>
                  Distance Learning
                </Link>
              </li>
              <li>
                <Link href="#" className={linkCls}>
                  Travel &amp; Tourism
                </Link>
              </li>
            </ul>
          </div>

          <div className="w-1/8">
            <h4 className="mb-4 text-xl font-semibold">Company</h4>
            <ul className="text-sm leading-7">
              <li>
                <Link href="#" className={linkCls}>
                  About Us
                </Link>
              </li>
              <li>
                <Link href="#" className={linkCls}>
                  Careers
                </Link>
              </li>
              <li>
                <Link href="#" className={linkCls}>
                  Blog
                </Link>
              </li>
              <li>
                <Link href="#" className={linkCls}>
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="w-3/8 ">
            <p className="text-lg leading-7 text-gray-300">
              CourseEnglish helps learners find the right English programs, compare options, and book with confidence.
            </p>

            <div className="mt-6 flex items-center gap-3">
              {[faLinkedinIn, faFacebookF, faInstagram, faTwitter].map((icon) => (
                <a
                  key={icon.iconName}
                  href="#"
                  className={socialBtn}
                  aria-label={icon.iconName}
                >
                  <FontAwesomeIcon icon={icon} className="text-3xl" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* mobiel section  */}
        <div className=" md:hidden" >
          <div className="py-2 text-center" >
            <div className="flex flex-col justify-between">
            <p className="text-sm leading-7 text-gray-300">
              CourseEnglish helps learners find the right English programs, compare options, and book with confidence.
            </p>

            <div className="my-6 flex items-center justify-center gap-3">
              {[faLinkedinIn, faFacebookF, faInstagram, faTwitter].map((icon) => (
                <a
                  key={icon.iconName}
                  href="#"
                  className={socialBtn}
                  aria-label={icon.iconName}
                >
                  <FontAwesomeIcon icon={icon} />
                </a>
              ))}
            </div>
          </div>
            
          </div>
          <div className="flex gap-4 justify-between px-4 mb-8">
              <div>
                <h4 className="mb-4 text-xl font-semibold">Programs</h4>
                <ul className="text-sm leading-7">
                  <li>
                    <Link href="#" className={linkCls}>
                      Language Institutes
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className={linkCls}>
                      Summer Programs
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className={linkCls}>
                      Distance Learning
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className={linkCls}>
                      Travel &amp; Tourism
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="mb-4 text-xl font-semibold">Company</h4>
                <ul className="text-sm leading-7">
                  <li>
                    <Link href="#" className={linkCls}>
                      About Us
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className={linkCls}>
                      Careers
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className={linkCls}>
                      Blog
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className={linkCls}>
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>
          </div>
          
          {/* stay loop  */}
          <div className="px-2 text-center">
            <h3 className="mb-6 text-2xl font-semibold">Stay in the loop</h3>
            <form onSubmit={submit} className="px-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full rounded-full bg-white px-5 py-2 mb-4 text-gray-900 placeholder-gray-400 outline-none focus:ring-2 focus:ring-sky-400"
                required
              />
              <button type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#5b96d1] px-2 py-2 text-white hover:bg-[#4f89c3]"
              >
                <FontAwesomeIcon icon={faPaperPlane} className="text-sm" />
                <span>Subscribe</span>
              </button>
            </form>
          </div>

          
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 text-sm text-gray-300">
          <div className="flex items-center gap-3">
            <span className="opacity-80">CourseEnglish</span>
          </div>
          <div className="opacity-80">All rights reserved © {year}</div>
        </div>
      </div>
    </footer>
  );
}
