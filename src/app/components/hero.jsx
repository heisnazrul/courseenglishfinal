// components/HeroSection.js
"use client";

import Image from "next/image";
import { useState } from "react";
import HeroSearch from "./HeroSearch";
import HeroDropdown from "./HeroDropdown";
import HeroDatePicker from "./HeroDatePicker";

const SERVICES = [
  { id: "accommodation", label: "Accommodation", defaultChecked: true },
  { id: "airport", label: "Pickup" },
  { id: "insurance", label: "Insurance" },
];

export default function HeroSection() {
  const [selectedServices, setSelectedServices] = useState(() => {
    const initial = {};
    SERVICES.forEach((s) => {
      if (s.defaultChecked) initial[s.id] = true;
    });
    return initial;
  });

  const toggleService = (id) => {
    setSelectedServices((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const renderServiceControls = (variant) => (
    <div
      className={
        variant === "desktop"
          ? "flex flex-wrap items-center gap-2"
          : "flex gap-2 text-sm"
      }
    >
      {SERVICES.map((service) => {
        const checked = !!selectedServices[service.id];
        return (
          <button
            key={`${variant}-${service.id}`}
            type="button"
            onClick={() => toggleService(service.id)}
            className={`inline-flex items-center gap-2 rounded-full px-3 py-2 ${variant === "desktop"
              ? "text-lg font-bold"
              : "text-sm font-semibold"
              } text-slate-700 transition`}
          >
            <Image
              src={
                checked
                  ? "/assets/icons/selected-blue.svg"
                  : "/assets/icons/selected-null.svg"
              }
              alt={checked ? "Selected" : "Not selected"}
              width={20}
              height={20}
              className="h-5 w-5"
            />
            <span>{service.label}</span>
          </button>
        );
      })}
    </div>
  );

  return (
    <section className="relative w-full md:bg-[#E8F3FC]">
      {/* Hero background: desktop only */}
      <div className="pointer-events-none select-none absolute inset-0 hidden md:block overflow-hidden">
        <Image
          src="/assets/hero.png"
          alt=""
          fill
          priority
          className="object-center opacity-35"
        />
      </div>

      {/* ===== DESKTOP / LARGE SCREENS ===== */}
      <div className="relative hidden md:flex flex-col gap-10  md:flex-row md:items-end px-4 md:px-10 xl:px-20 2xl:px-40">
        {/* LEFT: Text + card (your original desktop design) */}
        <div className="w-full md:w-2/3 py-10 md:pt-16 md:pb-0">
          {/* Promo line */}
          <div className="mb-4 flex max-w-3xl items-center gap-4 text-slate-700">

            <Image
              src="/assets/icons/fire.svg"
              alt="Fire icon"
              width={24}
              height={24}
              className="h-10 w-10"
            />
            <p className="text-xl">
              Our offers are exclusive. We guarantee the best prices and
              services and will pay the difference if you find a better price
              or service.
            </p>
          </div>

          {/* Heading + subheading */}
          <div className="max-w-4xl">
            <h1 className="py-2 text-xl font-extrabold tracking-tight text-slate-900 sm:text-4xl md:text-6xl">
              Start your study journey now
            </h1>
            <p className="mt-2 text-xl text-slate-600">
              Discover the best institutes and accredited programs around the
              world, and choose the destination that fits your goals with ease.
            </p>
          </div>

          {/* Card */}
          <div className="mt-6 max-w-3xl">
            {/* New Hero Search Component */}
            <HeroSearch />

            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              <HeroDropdown
                label="Course type"
                placeholder="Select course type"
                options={["General English", "Intensive English", "Semi-Intensive", "IELTS Preparation", "Business English", "Cambridge Exam Prep"]}
              />
              <HeroDropdown
                label="Number of weeks"
                placeholder="Select weeks"
                options={Array.from({ length: 48 }, (_, i) => `${i + 1} Week${i === 0 ? '' : 's'}`)}
              />
              <HeroDatePicker
                label="Start date"
                placeholder="Select start date"
              />
            </div>

            <div className="mt-4 text-lg font-bold text-slate-700">
              {renderServiceControls("desktop")}
            </div>

            <button
              type="button"
              className="my-6 inline-flex items-center justify-center rounded-lg bg-[#135FAE] px-10 py-4 text-xl font-bold text-white shadow-md hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-[#135FAE] focus:ring-offset-2 focus:ring-offset-white"
            >
              Search
            </button>
          </div>
        </div>

        {/* RIGHT: figure (desktop only, bottom-aligned) */}
        <div className="relative hidden w-full md:flex md:w-1/3 items-end justify-end">
          <Image
            src="/assets/fig.png"
            alt="Student giving thumbs up"
            width={430}
            height={500}
            className="relative pt-20 z-10 h-auto w-full max-w-md md:scale-125 md:origin-bottom"
            priority
          />
        </div>
      </div>

      {/* ===== MOBILE / SMALL SCREENS ===== */}
      <div className="relative md:hidden flex justify-center px-2 py-6">
        <div className="w-full max-w-sm px-4 py-6">
          {/* Mobile heading */}
          <h2 className="text-center text-2xl font-extrabold leading-snug text-slate-900 pb-4">
            Start your study journey now
          </h2>

          {/* Fields */}
          <div className="mt-4 space-y-3">
            {/* Destination */}
            <HeroSearch />

            {/* Row: number of weeks + start date */}
            <div className="grid grid-cols-2 gap-3">
              <HeroDropdown
                label="Weeks"
                placeholder="Select weeks"
                options={Array.from({ length: 48 }, (_, i) => `${i + 1} Week${i === 0 ? '' : 's'}`)}
              />
              <HeroDatePicker
                label="Start date"
                placeholder="Select date"
              />
            </div>

            {/* Course type full width */}
            <div className="mt-3">
              <HeroDropdown
                label="Course type"
                placeholder="Select course type"
                options={["General English", "Intensive English", "Semi-Intensive", "IELTS Preparation", "Business English"]}
              />
            </div>
          </div>

          {/* Radios */}
          <div className=" mt-4 text-xs font-medium text-slate-700">
            {renderServiceControls("mobile")}
          </div>

          {/* Button */}
          <button
            type="button"
            className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-[#135FAE] px-4 py-3 text-sm font-semibold text-white shadow-md hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-[#135FAE] focus:ring-offset-2 focus:ring-offset-white"
          >
            Search
          </button>
        </div>
      </div>
    </section>
  );
}
