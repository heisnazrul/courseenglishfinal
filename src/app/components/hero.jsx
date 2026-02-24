// components/HeroSection.js
"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import HeroSearch from "./HeroSearch";
import HeroDropdown from "./HeroDropdown";
import HeroDatePicker from "./HeroDatePicker";
import { useApi } from "@/lib/courseenglishApi";
import { useCourseEnglishSettings } from "@/lib/courseenglishSettings";

const DEFAULT_SERVICE_MAP = [
  { key: "accommodation", en: "Accommodation", ar: "السكن" },
  { key: "pickup", en: "Pickup", ar: "الاستقبال" },
  { key: "insurance", en: "Insurance", ar: "التأمين" },
];

function formatLocalDate(date) {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) return "";
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export default function HeroSection() {
  const router = useRouter();
  const { data: cmsData } = useApi("/courseenglish/home/cms");
  const { data: utilities } = useApi("/courseenglish/utilities");
  const { language } = useCourseEnglishSettings(); // 'ar' or 'en'
  // Fix language check: useCourseEnglishSettings returns 'language', but code used 'isArabic' derived check or just language string.
  // existing code used language === 'ar'.

  const hero = cmsData?.hero?.[language] ?? cmsData?.hero?.en ?? {};
  const promoIcon = hero.promo_icon || "/assets/icons/fire.svg";
  const figureImage = hero.figure_image || "/assets/fig.png";
  const serviceLabels =
    hero.services && hero.services.length > 0
      ? hero.services
      : DEFAULT_SERVICE_MAP.map((item) => (language === "ar" ? item.ar : item.en));
  const serviceKey = Array.isArray(serviceLabels) ? serviceLabels.join("|") : String(serviceLabels || "");
  const services = useMemo(() => {
    if (Array.isArray(serviceLabels) && serviceLabels.length) {
      return serviceLabels.map((item, index) => {
        const label = typeof item === "string" ? item : (item?.label || item?.name || "");
        const key =
          item?.key ||
          DEFAULT_SERVICE_MAP[index]?.key ||
          `service-${index}`;
        return {
          id: key,
          label: label || (language === "ar" ? DEFAULT_SERVICE_MAP[index]?.ar : DEFAULT_SERVICE_MAP[index]?.en) || `Service ${index + 1}`,
          defaultChecked: index === 0,
        };
      });
    }
    return DEFAULT_SERVICE_MAP.map((item, index) => ({
      id: item.key,
      label: language === "ar" ? item.ar : item.en,
      defaultChecked: index === 0,
    }));
  }, [serviceKey, language]);
  const [selectedServices, setSelectedServices] = useState({});

  // -- Search State --
  const [destination, setDestination] = useState(null);
  const [courseType, setCourseType] = useState(null);
  const [weeks, setWeeks] = useState(12);
  const [startDate, setStartDate] = useState(null);

  useEffect(() => {
    const initial = {};
    services.forEach((service) => {
      if (service.defaultChecked) initial[service.id] = true;
    });
    setSelectedServices(initial);
  }, [services]);

  const toggleService = (id) => {
    setSelectedServices((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleSearch = () => {
    const params = new URLSearchParams();

    if (destination) {
      if (destination.type === 'school') params.set('school_slug', destination.slug);
      if (destination.type === 'city') params.set('city_slug', destination.slug);
      if (destination.type === 'country') params.set('country_slug', destination.slug);
    }

    if (courseType) params.set('course_type', courseType);
    if (weeks) params.set('weeks', weeks);
    if (startDate) params.set('start_date', formatLocalDate(startDate));

    router.push(`/language-institutes?${params.toString()}`);
  };

  const renderServiceControls = (variant) => (
    <div
      className={
        variant === "desktop"
          ? "flex flex-wrap items-center gap-2"
          : "flex gap-2 text-sm"
      }
    >
      {services.map((service) => {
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

  const courseTypeOptions =
    utilities?.language_course_types?.map((type) =>
      language === "ar" ? type.ar_name || type.name : type.name || type.ar_name
    ) ?? [
      "General English",
      "Intensive English",
      "Semi-Intensive",
      "IELTS Preparation",
      "Business English",
    ];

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

            <img
              src={promoIcon}
              alt="Promo icon"
              className="h-10 w-10"
              loading="lazy"
            />
            <p className="text-xl">
              {hero.promo_text ||
                "Our offers are exclusive. We guarantee the best prices and services and will pay the difference if you find a better price or service."}
            </p>
          </div>

          {/* Heading + subheading */}
          <div className="max-w-4xl">
            <h1 className="py-2 text-xl font-extrabold tracking-tight text-slate-900 sm:text-4xl md:text-6xl">
              {hero.headline || "Start your study journey now"}
            </h1>
            <p className="mt-2 text-xl text-slate-600">
              {hero.subheadline ||
                "Discover the best institutes and accredited programs around the world, and choose the destination that fits your goals with ease."}
            </p>
          </div>

          {/* Card */}
          <div className="mt-6 max-w-3xl">
            {/* New Hero Search Component */}
            <HeroSearch
              placeholder={hero.search_placeholder || "Enter your preferred destination"}
              subPlaceholder={hero.search_subtext || "Enter country, city, or institute"}
              onSelect={(dest) => setDestination(dest)}
            />

            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              <HeroDropdown
                label={hero.course_label || "Course type"}
                placeholder={hero.course_placeholder || "Select course type"}
                options={courseTypeOptions}
                selectedValue={courseType}
                onSelect={(val) => setCourseType(val)}
              />
              <HeroDropdown
                label={hero.weeks_label || "Number of weeks"}
                placeholder={hero.weeks_placeholder || "Select weeks"}
                options={Array.from({ length: 48 }, (_, i) => `${i + 1} Week${i === 0 ? '' : 's'}`)}
                scroll
                selectedValue={weeks ? `${weeks} Week${weeks === 1 ? "" : "s"}` : undefined}
                onSelect={(val) => setWeeks(parseInt(val))}
              />
              <HeroDatePicker
                label={hero.start_label || "Start date"}
                placeholder={hero.start_placeholder || "Select start date"}
                selectedDate={startDate}
                onSelect={(date) => setStartDate(date)}
              />
            </div>

            <div className="mt-4 text-lg font-bold text-slate-700">
              {renderServiceControls("desktop")}
            </div>

            <button
              type="button"
              className="my-6 inline-flex items-center justify-center rounded-lg bg-[#135FAE] px-10 py-4 text-xl font-bold text-white shadow-md hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-[#135FAE] focus:ring-offset-2 focus:ring-offset-white"
              onClick={handleSearch}
            >
              {hero.search_button_text || "Search"}
            </button>
          </div>
        </div>

        {/* RIGHT: figure (desktop only, bottom-aligned) */}
        <div className="relative hidden w-full md:flex md:w-1/3 items-end justify-end">
          <img
            src={figureImage}
            alt="Student giving thumbs up"
            className="relative pt-20 z-10 h-auto w-full max-w-md md:scale-125 md:origin-bottom"
            loading="lazy"
          />
        </div>
      </div>

      {/* ===== MOBILE / SMALL SCREENS ===== */}
      <div className="relative md:hidden flex justify-center px-2 py-6">
        <div className="w-full max-w-sm px-4 py-6">
          {/* Mobile heading */}
          <h2 className="text-center text-2xl font-extrabold leading-snug text-slate-900 pb-4">
            {hero.headline || "Start your study journey now"}
          </h2>

          {/* Fields */}
          <div className="mt-4 space-y-3">
            {/* Destination */}
            <HeroSearch
              placeholder={hero.search_placeholder || "Enter your preferred destination"}
              subPlaceholder={hero.search_subtext || "Enter country, city, or institute"}
              onSelect={(dest) => setDestination(dest)}
            />

            {/* Row: number of weeks + start date */}
            <div className="grid grid-cols-2 gap-3">
              <HeroDropdown
                label={hero.weeks_label || "Weeks"}
                placeholder={hero.weeks_placeholder || "Select weeks"}
                options={Array.from({ length: 48 }, (_, i) => `${i + 1} Week${i === 0 ? '' : 's'}`)}
                scroll
                selectedValue={weeks ? `${weeks} Week${weeks === 1 ? "" : "s"}` : undefined}
                onSelect={(val) => setWeeks(parseInt(val))}
              />
              <HeroDatePicker
                label={hero.start_label || "Start date"}
                placeholder={hero.start_placeholder || "Select date"}
                selectedDate={startDate}
                onSelect={(date) => setStartDate(date)}
              />
            </div>

            {/* Course type full width */}
            <div className="mt-3">
              <HeroDropdown
                label={hero.course_label || "Course type"}
                placeholder={hero.course_placeholder || "Select course type"}
                options={courseTypeOptions}
                selectedValue={courseType}
                onSelect={(val) => setCourseType(val)}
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
            onClick={handleSearch}
          >
            {hero.search_button_text || "Search"}
          </button>
        </div>
      </div>
    </section>
  );
}
