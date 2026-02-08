// components/MobileHeader.js
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faXmark,
  faHouse,
  faPhone,
  faCircleQuestion,
  faChevronDown,
  faSterlingSign,
} from "@fortawesome/free-solid-svg-icons";
import {
  faWhatsapp,
  faLinkedinIn,
  faFacebookF,
  faInstagram,
  faXTwitter,
} from "@fortawesome/free-brands-svg-icons";

function useDismiss(ref, onClose) {
  useEffect(() => {
    function onClick(e) {
      if (!ref.current) return;
      if (!ref.current.contains(e.target)) onClose?.();
    }
    function onEsc(e) {
      if (e.key === "Escape") onClose?.();
    }
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onEsc);
    };
  }, [ref, onClose]);
}

const CHIPS = [
  { href: "/language-institutes", label: "Language Institutes" },
  { href: "/summer-programs", label: "Summer Programs" },
  { href: "/online-courses", label: "Online Courses" },
  { href: "/university-admissions", label: "University Admissions" },
];

export default function MobileHeader() {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState("en"); 
  const [cur, setCur] = useState("sar");
  const [openLang, setOpenLang] = useState(false);
  const [openCur, setOpenCur] = useState(false);
  const [activeChip, setActiveChip] = useState(CHIPS[0].href);
  const chipsRef = useRef(null);
  const chipRefs = useRef({});
  const [thumb, setThumb] = useState({ width: 0, left: 0 });

  const trackRef = useRef(null);
  const computeThumb = (customLeft) => {
    const track = trackRef.current;
    const container = chipsRef.current;
    if (!track || !container) return;
    const trackWidth = track.clientWidth;
    const scrollWidth = container.scrollWidth;
    const clientWidth = container.clientWidth;
    const scrollLeft = customLeft ?? container.scrollLeft;
    const thumbWidth = Math.max(32, Math.min(80, (clientWidth / scrollWidth) * trackWidth));
    const maxLeft = Math.max(0, trackWidth - thumbWidth);
    const left =
      scrollWidth > clientWidth
        ? (scrollLeft / (scrollWidth - clientWidth)) * maxLeft
        : 0;
    setThumb({ width: thumbWidth, left });
  };

  const panelRef = useRef(null);
  useDismiss(panelRef, () => setOpen(false));

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const el = chipsRef.current;
    if (!el) return;

    const updateThumb = (left) => computeThumb(left);

    updateThumb();
    const onScroll = () => updateThumb();
    el.addEventListener("scroll", onScroll, { passive: true });
    const ro = new ResizeObserver(() => updateThumb());
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", onScroll);
      ro.disconnect();
    };
  }, []);

  const activateChip = (href) => {
    setActiveChip(href);
    const container = chipsRef.current;
    const target = chipRefs.current[href];
    if (!container || !target) return;
    const containerWidth = container.clientWidth;
    const targetCenter = target.offsetLeft + target.offsetWidth / 2;
    const scrollTo =
      href === CHIPS[0].href ? 0 : targetCenter - containerWidth / 2;
    const nextLeft = Math.max(0, scrollTo);
    container.scrollTo({
      left: nextLeft,
      behavior: "smooth",
    });
    requestAnimationFrame(() => computeThumb(nextLeft));
  };

  return (
    <>
    <header className="block md:hidden w-full">
      {/* Promo bar */}
      <div className="flex justify-center items-center px-4  bg-[#1E6FBC] text-white text-sm leading-5">
        <div className="px-4  text-center">
         Our exclusive offers guarantee the best prices and services. If you find a better price or service, we’ll match it.
        </div>
        <div>
          <Image
            src="/assets/icons/dscount-top.svg"
            alt="discount icon"
            width={24}
            height={24}
            className="h-20 w-20"
          />
        </div>
      </div>

      {/* Main blue bar */}
      <div className="bg-[#135FAE] text-white">
        <div className="px-3 py-3 flex items-center justify-between">
          {/* Hamburger */}
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/20 ring-4 ring-white/10 hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <FontAwesomeIcon icon={faBars} className="h-5 w-5" />
          </button>

          {/* Center logo */}
          <div className="flex flex-col items-center">
            <Image
              src="/logo-white.png"
              alt="Course"
              width={110}
              height={32}
              className="h-12 w-auto"
              priority
            />
          </div>

          {/* WhatsApp */}
          <Link
            href="https://wa.me/0000000000"
            aria-label="Contact via WhatsApp"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/20  text-[#25D366] ring-4 ring-white/10 hover:brightness-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <FontAwesomeIcon icon={faWhatsapp} className="h-10 w-10 text-2xl text-white" />
          </Link>
        </div>

        {/* Category chips */}
        <div className="px-2 pb-5">
          <div
            className="chips-scroll relative flex gap-4 overflow-x-auto  pb-3"
            ref={chipsRef}
          >
            {CHIPS.map((chip) => (
              <Chip
                key={chip.href}
                href={chip.href}
                active={activeChip === chip.href}
                onClick={() => activateChip(chip.href)}
                innerRef={(el) => {
                  if (el) chipRefs.current[chip.href] = el;
                }}
              >
                {chip.label}
              </Chip>
            ))}
          </div>
          <div className="relative mt-2 w-full">
            <div
              ref={trackRef}
              className="pointer-events-none h-2.5 w-full rounded-full bg-[#2a7dc6]"
            >
              <div
                className="absolute h-2.5 rounded-full bg-white shadow-[0_0_6px_rgba(255,255,255,0.6)]"
                style={{ width: `${thumb.width}px`, transform: `translateX(${thumb.left}px)` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen drawer */}
      {open && (
        <div className="fixed inset-0 z-50 bg-[#135FAE] text-white">
          {/* Close button row */}
          <div className="px-3 py-3 flex justify-end">
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-white/20 ring-4 ring-white/10 hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <FontAwesomeIcon icon={faXmark} className="h-5 w-5" />
            </button>
          </div>

          {/* Drawer content */}
          <div
            ref={panelRef}
            className="px-3 pb-6 overflow-y-auto h-[calc(100vh-56px)]"
          >
            {/* Quick tiles */}
            <div className="grid grid-cols-3 gap-3 mb-4">
              <Tile href="/" label="Home" icon={faHouse} />
              <Tile href="/contact" label="Contact Us" icon={faPhone} />
              <Tile href="/faq" label="FAQ" icon={faCircleQuestion} />
            </div>

            {/* Menu list */}
            <div className="space-y-2">
              <MenuButton href="/offers">Offers</MenuButton>
              <MenuButton href="/about-us">About Us</MenuButton>
              <MenuButton href="/team">Team</MenuButton>
              <MenuButton href="/blog">Blog</MenuButton>
              <MenuButton href="/english-language-schools">
                English Language Schools
              </MenuButton>
              <MenuButton href="/summer-program">
                Summer Program
              </MenuButton>
              <MenuButton href="/university-admissions">
                University Admission
              </MenuButton>
            </div>

            {/* Language & Currency selectors */}
            <div className="mt-4 grid grid-cols-2 gap-3">
              {/* Language */}
              <Dropdown
                label={lang === "en" ? "English" : "Arabic"}
                icon={
                  <img
                    src={lang === "en" ? "/assets/flags/gb.svg" : "/assets/flags/sa.svg"}
                    alt=""
                    className="h-4 w-6 rounded-[2px] ring-1 ring-white/20"
                    style={{ height: "auto", width: "auto" }}
                  />
                }
                open={openLang}
                setOpen={(v) => {
                  setOpenLang(v);
                  if (v) setOpenCur(false);
                }}
              >
                <DropdownOption
                  onClick={() => setLang("en")}
                  icon={<img src="/assets/flags/gb.svg" alt="" className="h-4 w-6 rounded-[2px]" style={{ height: "auto", width: "auto" }} />}
                  label="English"
                />
                <DropdownOption
                  onClick={() => setLang("ar")}
                  icon={<img src="/assets/flags/sa.svg" alt="" className="h-4 w-6 rounded-[2px]" style={{ height: "auto", width: "auto" }} />}
                  label="Arabic"
                />
              </Dropdown>

              {/* Currency */}
              <Dropdown
                label={cur.toUpperCase()}
                icon={
                  cur === "sar" ? (
                    <img
                      src="/assets/sar.svg"
                      alt=""
                      className="h-4 w-4"
                    />
                  ) : (
                    <FontAwesomeIcon icon={faSterlingSign} className="h-4 w-4" />
                  )
                }
                open={openCur}
                setOpen={(v) => {
                  setOpenCur(v);
                  if (v) setOpenLang(false);
                }}
              >
                <DropdownOption
                  onClick={() => setCur("sar")}
                  icon={<img src="/assets/sar-icn.svg" alt="" className="h-4 w-4" />}
                  label="SAR"
                />
                <DropdownOption
                  onClick={() => setCur("gbp")}
                  icon={<FontAwesomeIcon icon={faSterlingSign} className="h-4 w-4" />}
                  label="GBP"
                />
              </Dropdown>
            </div>

            {/* Social icons */}
            <div className="mt-5 flex items-center gap-3 mx-auto justify-center">
              <Social href="#" icon={faLinkedinIn} label="LinkedIn" />
              <Social href="#" icon={faFacebookF} label="Facebook" />
              <Social href="#" icon={faInstagram} label="Instagram" />
              <Social href="#" icon={faXTwitter} label="X (Twitter)" />
            </div>

            {/* Footer links */}
            <div className="mt-4 flex items-center justify-center gap-4 text-[12px] opacity-90">
              <Link href="/privacy">Privacy Policy</Link>
              <span>•</span>
              <Link href="/terms">Terms &amp; Conditions</Link>
            </div>
          </div>
        </div>
      )}
    </header>
    <style jsx>{`
      .chips-scroll {
        scrollbar-width: none;
      }
      .chips-scroll::-webkit-scrollbar {
        display: none;
      }
    `}</style>
    </>
  );
}

/* Small reusable pieces */

function Chip({ href, children, active, onClick, innerRef }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      ref={innerRef}
      className={`whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-semibold focus:outline-none ${
        active ? "bg-white/15 text-white " : "bg-transparent text-white"
      }`}
    >
      {children}
    </Link>
  );
}

function Tile({ href, label, icon }) {
  return (
    <Link
      href={href}
      className="flex flex-col items-center justify-center gap-1 rounded-xl bg-white/10 px-3 py-4 text-center ring-1 ring-white/15 hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
    >
      <FontAwesomeIcon icon={icon} className="h-5 w-5" />
      <span className="text-[12px]">{label}</span>
    </Link>
  );
}

function MenuButton({ href, children }) {
  return (
    <Link
      href={href}
      className="flex items-center justify-between rounded-xl bg-white/10 px-4 py-3 text-[15px] ring-4 ring-white/20 hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
    >
      <span>{children}</span>
    </Link>
  );
}

function Dropdown({ label, icon, open, setOpen, children }) {
  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between rounded-lg bg-white/10 px-3 py-3 ring-1 ring-white/15 hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className="inline-flex items-center gap-2 text-sm">
          {icon}
          {label}
        </span>
        <FontAwesomeIcon
          icon={faChevronDown}
          className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div className="absolute left-0 right-0 mt-1 overflow-hidden rounded-lg bg-white text-slate-800 shadow-lg ring-1 ring-black/10 z-10">
          {children}
        </div>
      )}
    </div>
  );
}

function DropdownOption({ onClick, icon, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center gap-2 px-3 py-2 text-sm hover:bg-slate-50"
      role="option"
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}

function Social({ href, icon, label }) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/15 hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
    >
      <FontAwesomeIcon icon={icon} className="h-4 w-4" />
    </Link>
  );
}
