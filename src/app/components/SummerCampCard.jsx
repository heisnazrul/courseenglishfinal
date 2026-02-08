"use client";

import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLocationDot, faUser } from "@fortawesome/free-solid-svg-icons";

const TOKENS = {
    border: "#E4EDF8",
    primary: "#1F63AE",
    primaryShadow: "0 4px 12px rgba(31,99,174,.35)",
};

export default function SummerCampCard({ program }) {
    return (
        <article
            className="rounded-[24px] bg-white transition hover:shadow-lg"
            style={{ border: `1px solid ${TOKENS.border}` }}
        >
            {/* Image with fixed ratio & overlays */}
            <div className="relative m-4 rounded-[20px] bg-[#E7F0FB]">
                {/* ratio box: 4:3 */}
                <div className="relative w-full pb-[75%] overflow-hidden rounded-[20px]">
                    <img
                        src={program.image}
                        alt={program.title}
                        className="absolute inset-0 h-full w-full object-cover"
                        loading="lazy"
                    />
                </div>

                {/* Heart icon */}
                <button
                    type="button"
                    className="absolute left-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-white text-slate-700 shadow-md transition hover:bg-red-50 hover:text-red-500"
                >
                    <Image
                        src="/assets/icons/heart-regular-black.svg"
                        alt="Wishlist"
                        width={18}
                        height={18}
                        className="h-[18px] w-[18px]"
                    />
                </button>
                <button
                    type="button"
                    className="absolute left-4 top-15 grid h-9 w-9 place-items-center rounded-full bg-white text-slate-700 shadow-md transition hover:bg-blue-50 hover:text-blue-500"
                >
                    <Image
                        src="/assets/icons/compare.svg"
                        alt="Compare"
                        width={18}
                        height={18}
                        className="h-[18px] w-[18px]"
                    />
                </button>
            </div>

            {/* Content */}
            <div className="px-6 pb-5">
                {/* Title */}
                <h3 className="text-left text-[18px] font-extrabold leading-snug text-slate-900 line-clamp-2 min-h-[50px]">
                    {program.title}
                </h3>

                {/* Location */}
                <div className="mt-2 flex items-center gap-2 text-[13px] text-slate-600">
                    <FontAwesomeIcon icon={faLocationDot} className="text-[#1F63AE]" />
                    <span>
                        {program.city}, {program.country}
                    </span>
                </div>

                {/* Age range */}
                <div className="mt-1 flex items-center gap-2 text-[13px] text-slate-600">
                    <FontAwesomeIcon icon={faUser} className="text-[#1F63AE]" />
                    <span>{program.ageRange}</span>
                </div>

                {/* Description */}
                <p className="mt-3 line-clamp-2 text-[14px] leading-6 text-slate-500 min-h-[48px]">
                    {program.description}
                </p>

                {/* Footer: Price & CTA */}
                <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4">
                    <div className="text-[14px] text-slate-700">
                        <span className="text-slate-600">From </span>
                        <span className="font-bold text-slate-900">
                            {program.priceFrom || program.price}
                        </span>
                        <span className="text-slate-600"> / week</span>
                    </div>
                </div>
            </div>
        </article>
    );
}
