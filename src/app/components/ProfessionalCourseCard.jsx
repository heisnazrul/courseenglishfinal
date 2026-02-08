"use client";

import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLocationDot, faCertificate } from "@fortawesome/free-solid-svg-icons";

const TOKENS = {
    border: "#E4EDF8",
    primary: "#1F63AE",
    primaryShadow: "0 4px 12px rgba(31,99,174,.35)",
};

export default function ProfessionalCourseCard({ course }) {
    return (
        <article
            className="rounded-[24px] bg-white transition hover:shadow-lg"
            style={{ border: `1px solid ${TOKENS.border}` }}
        >
            {/* Image + overlays with ratio box */}
            <div className="relative m-3 overflow-hidden rounded-[22px] bg-[#E7F0FB]">
                {/* 4:3 ratio box (height = 75% of width) */}
                <div className="relative w-full pb-[75%]">
                    <img
                        src={course.image}
                        alt={course.title}
                        className="absolute inset-0 h-full w-full rounded-[22px] object-cover"
                        loading="lazy"
                    />
                </div>

                {/* wishlist heart */}
                <button
                    type="button"
                    className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white text-slate-700 shadow-md transition hover:bg-red-50 hover:text-red-500"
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
                    className="absolute right-3 top-15 grid h-9 w-9 place-items-center rounded-full bg-white text-slate-700 shadow-md transition hover:bg-blue-50 hover:text-blue-500"
                >
                    <Image
                        src="/assets/icons/compare.svg"
                        alt="Compare"
                        width={18}
                        height={18}
                        className="h-[18px] w-[18px]"
                    />
                </button>

                {/* Category pill */}
                <div className="absolute left-3 top-3 rounded-full bg-[#1F63AE] px-3 py-1 text-xs font-semibold text-white shadow">
                    {course.category || course.subject || "Course"}
                </div>
            </div>

            {/* body */}
            <div className="px-5 pb-4">
                {/* provider pill */}
                <div className="flex justify-start">
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#E7F2FF] px-3 py-1 text-[12px] font-semibold text-[#1F63AE]">
                        <FontAwesomeIcon icon={faCertificate} className="text-[10px]" />
                        {course.provider || "Certified"}
                    </span>
                </div>

                {/* location */}
                <div className="mt-3 flex items-center gap-2 text-[13px] text-slate-600">
                    <FontAwesomeIcon icon={faLocationDot} className="text-[#1F63AE]" />
                    <span>{course.location || "Online / Hybrid"}</span>
                </div>

                {/* course title */}
                <h3 className="mt-2 text-left text-[18px] font-extrabold leading-snug text-slate-900 line-clamp-2 min-h-[50px]">
                    {course.title}
                </h3>

                {/* price row (LTR) */}
                <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3">
                    <div className="text-[14px] text-slate-700">
                        {course.price && (
                            <>
                                <span className="text-slate-500">Starting from </span>
                                <span className="font-bold text-slate-900">{course.price}</span>
                            </>
                        )}
                        {!course.price && <span className="font-bold text-slate-900">Enquire for Price</span>}
                    </div>
                    <span className="text-xs font-bold text-slate-400">{course.duration}</span>
                </div>
            </div>
        </article>
    );
}
