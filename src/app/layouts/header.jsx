// components/DesktopHeader.js
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

export default function DesktopHeader() {
  const [openLang, setOpenLang] = useState(false);
  const [openCur, setOpenCur] = useState(false);
  const [currency, setCurrency] = useState("SAR");
  const [language, setLanguage] = useState("English");
  const pathname = usePathname();
  const currencyRef = useRef(null);
  const languageRef = useRef(null);

  const navLinks = [
    { href: "/language-institutes", label: "Language Institutes" },
    { href: "/summer-programs", label: "Summer Programs" },
    { href: "/online-courses", label: "Online Courses" },
    { href: "/university-admissions", label: "University Admissions" },
    { href: "/travel-and-tourism", label: "Travel & Tourism" },
    { href: "/training-and-professional-courses", label: "Training & Professional Courses", style: "hidden xl:block" },
  ];
  const mainNav = [
    { href: "/", label: "Home" },
    { href: "/offers", label: "Offers" },
    { href: "/about-us", label: "About Us" },
    { href: "/contact-us", label: "Contact Us" },
    { href: "/articles", label: "Articles" },
  ];

  const currencies = [
    {
      code: "SAR",
      label: "Saudi Riyal",
      symbol: "﷼",
      iconLight: "/assets/sar.svg",
      iconDark: "/assets/sar-icn.svg",
    },
    {
      code: "GBP",
      label: "British Pound",
      symbol: "£",
      iconLight: "/assets/gbp.svg",
      iconDark: "/assets/gbp-icn.svg",
    },
  ];

  const languages = [
    { code: "English", label: "English", flag: "/assets/flags/gb.svg" },
    { code: "Arabic", label: "Arabic", flag: "/assets/flags/sa.svg" },
  ];

  const activeIndex = navLinks.findIndex((link) => pathname?.startsWith(link.href));
  const isActive = (index) => (activeIndex === -1 ? index === 0 : index === activeIndex);
  const isMainActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname?.startsWith(href);
  };

  // close dropdowns on outside click
  useEffect(() => {
    function handleClick(event) {
      if (currencyRef.current && !currencyRef.current.contains(event.target)) {
        setOpenCur(false);
      }
      if (languageRef.current && !languageRef.current.contains(event.target)) {
        setOpenLang(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <header className="hidden md:block w-full">
      {/* ===== Top blue bar ===== */}
      <div className="w-full bg-[#135FAE] text-white font-bold">
        <div className="px-4 md:px-10 xl:px-20 2xl:px-40">
          <div className="flex items-center justify-between h-17">
            {/* Left: your top navigation — unchanged order */}
            <nav className="flex items-center gap-4 text-[15px] font-bold">
              {navLinks.map((link, idx) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`py-5 border-b-8 transition ${link.style ?? ""} ${isActive(idx) ? "border-white" : "border-transparent"
                    }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Right: Currency + Language with dropdowns */}
            <div className="flex items-center gap-6">
              {/* Currency */}
              <div className="relative" ref={currencyRef}>
                <button
                  className="flex items-center gap-2 rounded px-2 py-1 opacity-90 hover:opacity-100 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                  aria-haspopup="listbox"
                  aria-expanded={openCur}
                  onClick={() => setOpenCur((s) => !s)}
                  type="button"
                >
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-sm font-semibold text-white">
                    {currency === "SAR" ? (
                      <Image
                        src="/assets/sar.svg"
                        alt="Currency"
                        width={18}
                        height={18}
                        className="h-[18px] w-[18px] brightness-0 invert"
                        priority
                      />
                    ) : (
                      <Image
                        src="/assets/gbp.svg"
                        alt="Currency"
                        width={18}
                        height={18}
                        className="h-[18px] w-[18px] brightness-0 invert"
                        priority
                      />
                    )}
                  </span>
                  <span className="font-semibold text-white">{currency}</span>
                  <ChevronDown color="text-white" />
                </button>

                <div
                  className={`absolute right-0 mt-2 w-56 rounded-2xl bg-white text-slate-900 shadow-lg ring-1 ring-black/5 z-50
                  ${openCur ? "block" : "hidden"}`}
                  role="listbox"
                >
                  <div className="p-2 space-y-1">
                    {currencies.map((item) => (
                      <button
                        key={item.code}
                        className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm transition ${currency === item.code ? "bg-slate-100 font-semibold" : "hover:bg-slate-50"
                          }`}
                        role="option"
                        onClick={() => {
                          setCurrency(item.code);
                          setOpenCur(false);
                        }}
                      >
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100 text-sm font-semibold text-slate-900">
                          <Image
                            src={item.iconDark || item.iconLight}
                            alt={item.label}
                            width={18}
                            height={18}
                            className="h-[18px] w-[18px]"
                          />
                        </span>
                        <div className="text-left">
                          <p className="font-semibold text-slate-900">{item.label}</p>
                          <p className="text-xs font-semibold text-slate-500">{item.code}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Language */}
              <div className="relative" ref={languageRef}>
                <button
                  className="flex items-center gap-2 rounded px-2 py-1 opacity-90 hover:opacity-100 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                  aria-haspopup="listbox"
                  aria-expanded={openLang}
                  onClick={() => setOpenLang((s) => !s)}
                  type="button"
                >
                  <Image
                    src={language === "Arabic" ? "/assets/flags/sa.svg" : "/assets/flags/gb.svg"}
                    alt={language}
                    width={18}
                    height={18}
                    className="h-[18px] w-[18px]"
                    priority
                  />
                  <span className="font-medium">{language}</span>
                  <ChevronDown color="text-white" />
                </button>

                <div
                  className={`absolute right-0 mt-2 w-56 rounded-2xl bg-white text-slate-900 shadow-lg ring-1 ring-black/5 z-50
                  ${openLang ? "block" : "hidden"}`}
                  role="listbox"
                >
                  <div className="p-2 space-y-1">
                    {languages.map((item) => (
                      <button
                        key={item.code}
                        className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm transition ${language === item.code ? "bg-slate-100 font-semibold" : "hover:bg-slate-50"
                          }`}
                        role="option"
                        onClick={() => {
                          setLanguage(item.code);
                          setOpenLang(false);
                        }}
                      >
                        <Image
                          src={item.flag}
                          alt={item.label}
                          width={18}
                          height={18}
                          className="h-[18px] w-[18px]"
                        />
                        <div className="text-left">
                          <p className="text-slate-900">{item.label}</p>
                          <p className="text-xs text-slate-500">{item.code}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            {/* end right */}
          </div>
        </div>
      </div>

      {/* ===== Main white bar ===== */}
      <div className="w-full bg-white">
        <div className="px-4 md:px-10 xl:px-20 2xl:px-40">
          <div className="grid grid-cols-12 items-center gap-4 py-4">
            {/* Left: Logo (unchanged) */}
            <div className="col-span-3 flex items-center">
              <div className="flex items-center gap-3">
                <Image
                  src="/logo.png"
                  alt="Course"
                  width={150}
                  height={42}
                  className="h-14 w-auto"
                  priority
                />
              </div>
            </div>

            {/* Center: Menu */}
            <div className="col-span-6">
              <nav className="flex items-center justify-center gap-10 text-[15px]">
                {mainNav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`font-semibold transition ${isMainActive(item.href) ? "text-[#135FAE]" : "text-slate-800 hover:text-[#135FAE]"
                      }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>

            {/* Right: Actions (unchanged layout) */}
            <div className="col-span-3 flex items-center gap-4 justify-end">
              {/* Compare */}
              <Link
                href="/compare"
                aria-label="Compare"
                className="h-11 w-11 rounded-full bg-slate-100 text-slate-700 ring-1 ring-slate-200 hover:bg-slate-200 transition inline-flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#135FAE]/40"
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M7 7h10m0 0-3-3m3 3-3 3M17 17H7m0 0 3-3m-3 3 3 3"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>

              {/* Wishlist */}
              <Link
                href="/wishlist"
                aria-label="Wishlist"
                className="h-11 w-11 rounded-full bg-slate-100 text-slate-700 ring-1 ring-slate-200 hover:bg-slate-200 transition inline-flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#135FAE]/40"
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M12.001 20.25S4.5 15.192 4.5 9.988c0-2.486 1.996-4.5 4.46-4.5 1.56 0 2.94.81 3.54 2.01.6-1.2 1.98-2.01 3.54-2.01 2.464 0 4.46 2.014 4.46 4.5 0 5.204-7.5 10.262-7.5 10.262z"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>

              {/* Account */}
              <Link
                href="/student/dashboard"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#135FAE] px-8 py-3 text-white text-[15px] font-semibold shadow-sm hover:brightness-110 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#135FAE]/40"
              >
                <i className="fa-regular fa-user" aria-hidden />
                My Account
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="h-px w-full bg-slate-200" />
    </header>
  );
}

/* ===== Small inline icon ===== */
function ChevronDown({ color = "text-slate-800" }) {
  return <i className={`fa-solid fa-chevron-down text-[11px] opacity-90 ${color}`} aria-hidden />;
}
