"use client";

import Link from "next/link";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart, faExchangeAlt, faStar, faSignal, faBookOpen, faClock } from "@fortawesome/free-solid-svg-icons";

export default function InstituteCard({ institute }) {
    return (
        <Link href={`/language-institutes/${institute.id}`} className="block group">
            <div className="relative flex flex-col overflow-hidden rounded-[20px] border border-gray-100 bg-white shadow-sm transition-all hover:shadow-md">
                {/* Image Section */}
                <div className="relative h-[220px] w-full shrink-0 overflow-hidden">
                    <Image
                        src={institute.image}
                        alt={institute.name}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    {/* Top Right Badges (Highest Rated / Discount) - Stacked vertically */}
                    <div className="absolute right-3 top-3 flex flex-col items-end gap-1.5">
                        {/* Top Rated Badge */}
                        {institute.tags?.includes("Top Rated") && (
                            <div className="relative flex items-center justify-center">
                                {/* Background blur container */}
                                <div className="absolute inset-0 rounded-[4px] bg-white/30 backdrop-blur-md"></div>
                                <span className="relative z-10 px-2 py-1 text-[10px] font-bold text-white shadow-sm">
                                    Top Rated
                                </span>
                            </div>
                        )}
                        {/* Discount Badge */}
                        {(institute.tags || []).map((tag, idx) => {
                            if (tag.includes("OFF")) {
                                return (
                                    <span key={idx} className="rounded-[4px] bg-[#EF4444] px-2 py-1 text-[10px] font-bold text-white">
                                        {tag}
                                    </span>
                                );
                            }
                            return null;
                        })}
                    </div>

                    {/* Top Left Actions (Heart / Compare) - Stacked vertically */}
                    <div className="absolute left-3 top-3 flex flex-col gap-2">
                        <button
                            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-slate-400 backdrop-blur-sm transition hover:text-[#EF4444] z-10"
                            onClick={(e) => {
                                e.preventDefault(); // Prevent navigation when clicking actions
                                // Add action logic here
                            }}
                        >
                            <FontAwesomeIcon icon={faHeart} className="h-3.5 w-3.5" />
                        </button>
                        <button
                            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-slate-400 backdrop-blur-sm transition hover:text-[#0057B7] z-10"
                            onClick={(e) => {
                                e.preventDefault(); // Prevent navigation when clicking actions
                                // Add action logic here
                            }}
                        >
                            <FontAwesomeIcon icon={faExchangeAlt} className="h-3.5 w-3.5" />
                        </button>
                    </div>
                </div>

                {/* Content Section */}
                <div className="flex flex-1 flex-col p-5">
                    {/* Header: Rating & Country */}
                    <div className="mb-3 flex items-center justify-between">
                        <div className="flex items-center gap-1">
                            <div className="flex text-[#F59E0B]">
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <FontAwesomeIcon
                                        key={i}
                                        icon={faStar}
                                        className={`h-3 w-3 ${i < Math.round(institute.rating || 0) ? "" : "text-gray-200"}`}
                                    />
                                ))}
                            </div>
                        </div>

                        <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600">
                            <span>{institute.country_name || institute.location || "The United Kingdom"}</span>
                            <span className="text-lg leading-none">{institute.flag || "🇬🇧"}</span>
                        </div>
                    </div>

                    {/* Title */}
                    <h3 className="mb-4 text-base font-bold text-slate-900 md:text-lg">
                        {institute.name}
                    </h3>

                    {/* Info Icons Grid */}
                    <div className="mb-5 flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-500">
                        <div className="flex items-center gap-1.5">
                            <span className="text-[10px] uppercase text-[#94A3B8]">{institute.level || "A1"}</span>
                            <FontAwesomeIcon icon={faSignal} className="h-3 w-3 text-[#0057B7]" />
                        </div>
                        <div className="flex items-center gap-1.5">
                            <span>{institute.lessons || "20"} Lessons</span>
                            <FontAwesomeIcon icon={faBookOpen} className="h-3 w-3 text-[#0057B7]" />
                        </div>
                        <div className="flex items-center gap-1.5">
                            <span>{institute.hours || "15"} Hours</span>
                            <FontAwesomeIcon icon={faClock} className="h-3 w-3 text-[#0057B7]" />
                        </div>
                    </div>

                    {/* Course Badge */}
                    <div className="mb-6 self-start rounded-md bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
                        {institute.course_name || "General English"}
                    </div>

                    {/* Footer: Pricing */}
                    <div className="mt-auto flex items-end justify-between border-t border-dashed border-gray-100 pt-4">
                        <div className="flex items-center gap-2">
                            {institute.old_price && (
                                <span className="text-sm font-medium text-slate-400 line-through">
                                    {(institute.old_price).toLocaleString('en-GB', { style: 'currency', currency: 'GBP', minimumFractionDigits: 0 })}
                                </span>
                            )}
                        </div>

                        <div className="flex items-baseline gap-1 text-slate-900">
                            <span className="text-lg font-black tracking-tight">
                                {(institute.price_per_week || institute.price || 0).toLocaleString('en-GB', { style: 'currency', currency: 'GBP', minimumFractionDigits: 0 })}
                            </span>
                            <span className="text-xs font-medium text-slate-500">/ week</span>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
}
