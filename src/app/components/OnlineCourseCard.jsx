"use client";

import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const TOKENS = {
    border: "#E4EDF8",
    primary: "#1F63AE",
    primaryShadow: "0 4px 12px rgba(31,99,174,.35)",
};

export default function OnlineCourseCard({ course }) {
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

                {/* online pill */}
                <div className="absolute left-3 top-3 rounded-full bg-[#1F63AE] px-3 py-1 text-xs font-semibold text-white shadow">
                    {course.mode}
                </div>

                {/* discount pill */}
                <div className="absolute left-3 top-12 mt-1 rounded-full bg-[#E53935] px-3 py-1 text-xs font-semibold text-white shadow">
                    {course.discountLabel}
                </div>
            </div>

            {/* body */}
            <div className="px-5 pb-4">
                {/* provider pill */}
                <div className="flex justify-start">
                    <span className="inline-flex rounded-full bg-[#E7F2FF] px-4 py-1 text-[13px] font-semibold text-[#1F63AE]">
                        {course.provider}
                    </span>
                </div>

                {/* country + flag */}
                <div className="mt-4 flex items-center gap-2 text-[13px] text-slate-600">
                    <span className="text-lg">{course.flag}</span>
                    <span>{course.country}</span>
                </div>

                {/* course title */}
                <h3 className="mt-1 text-left text-[18px] font-extrabold leading-snug text-slate-900 line-clamp-2 min-h-[50px]">
                    {course.title}
                </h3>

                {/* price row (LTR) */}
                <div className="mt-3 flex items-baseline gap-2 text-[14px] text-slate-700">
                    <span className="font-semibold text-slate-900">{course.priceNew || course.price}</span>
                    {course.priceOld && (
                        <span className="text-slate-400 line-through">{course.priceOld}</span>
                    )}
                    <span className="text-slate-600">{course.priceUnit || "/ course"}</span>
                </div>
            </div>
        </article>
    );
}
