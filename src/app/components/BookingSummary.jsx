"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheckCircle } from "@fortawesome/free-solid-svg-icons";
import Image from "next/image";
import Link from "next/link";

export default function BookingSummary({ institute, selectedCourse, selectedAccommodation }) {
    // Mock calculations
    const coursePrice = selectedCourse ? selectedCourse.price : institute.price_per_week;
    const accPrice = selectedAccommodation ? selectedAccommodation.price : 0;
    const registrationFee = 50;
    const total = coursePrice + accPrice + registrationFee;
    const oldTotal = total * 1.25;

    return (
        <div className="w-full overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-xl">
            {/* Top Header - Light Blue */}
            <div className="bg-[#F0F7FC] py-6 text-center border-b border-gray-100 m-4 rounded-2xl">
                <h3 className="text-3xl font-black tracking-tight">
                    {total.toLocaleString('en-GB', { style: 'currency', currency: 'GBP', minimumFractionDigits: 0 }).replace('£', '')}<span className=" align-top text-[#1E293B]">£</span>
                </h3>
                <p className="text-sm font-bold text-slate-500">Total inclusive of all fees</p>
            </div>

            <div className="p-6">
                {/* Date Selection */}
                <div className="mb-6 space-y-4">
                    <div className="relative rounded-2xl border border-gray-200 bg-white px-5 py-4 transition hover:border-gray-300 hover:shadow-sm">
                        <label className="mb-1 block text-xs font-bold text-slate-400 uppercase tracking-wide">Study Dates</label>
                        <div className="flex items-center justify-between gap-2">
                            <div className="text-base font-black text-[#1E293B]">
                                Thu, 12 March
                            </div>
                            <div className="text-base font-black text-[#1E293B]">
                                Thu, 12 March
                            </div>
                        </div>
                    </div>
                    <div className="relative rounded-2xl border border-gray-200 bg-white px-5 py-4 transition hover:border-gray-300 hover:shadow-sm">
                        <label className="mb-1 block text-xs font-bold text-slate-400 uppercase tracking-wide">Duration</label>
                        <div className="text-base font-black text-[#1E293B]">
                            4 Weeks
                        </div>
                    </div>
                </div>

                {/* Coupon */}
                <div className="mb-8">
                    <label className="mb-3 block text-sm font-black text-[#1E293B]">Do you have a coupon?</label>
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Coupon Code"
                            className="w-full rounded-xl border border-gray-200 bg-gray-50 pl-5 pr-28 py-3.5 text-sm font-bold text-slate-700 outline-none transition focus:border-[#0057B7] focus:bg-white placeholder:text-gray-400"
                        />
                        <button className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg bg-[#CBD5E1] px-6 py-2 text-xs font-bold text-slate-600 transition hover:bg-slate-400 hover:text-white">
                            Apply
                        </button>
                    </div>
                </div>

                {/* Breakdown */}
                <div className="mb-8 space-y-4 text-sm font-medium">
                    <div className="flex justify-between text-[#1E293B]">
                        <span className="font-bold">General English (12 Weeks)</span>
                        <span className="font-black">£19,303.08</span>
                    </div>
                    <div className="flex justify-between text-[#1E293B]">
                        <span className="font-bold">Homestay (12 Weeks)</span>
                        <span className="font-black">£11,546.28</span>
                    </div>
                    <div className="flex justify-between text-[#1E293B]">
                        <span className="font-bold">Registration Fee</span>
                        <span className="font-black">£{registrationFee}</span>
                    </div>
                    <div className="flex justify-between text-[#10B981]">
                        <span className="font-bold">Course Discount</span>
                        <span className="font-black">- £20.00</span>
                    </div>
                    <div className="flex justify-between text-[#10B981]">
                        <span className="font-bold">Foundation Discount</span>
                        <span className="font-black">- £20.00</span>
                    </div>
                    <div className="flex justify-between text-[#10B981] border-t border-dashed border-gray-200 pt-3 mt-3">
                        <span className="font-bold">Total Discount</span>
                        <span className="font-black">£1,930.32</span>
                    </div>
                </div>

                {/* Footer Action */}
                <div className="flex items-center gap-2 border-t border-gray-100 pt-6">
                    {/* Price Summary */}
                    <div className="flex-1">
                        <div className="flex items-baseline gap-2">
                            <span className="text-xl font-black text-[#0057B7]">{total.toLocaleString('en-GB', { style: 'currency', currency: 'GBP', minimumFractionDigits: 0 }).replace('£', '')}<span className="text-md">£</span></span>
                            <span className="text-xl font-bold text-slate-300 line-through decoration-2">{oldTotal.toLocaleString('en-GB', { style: 'currency', currency: 'GBP', minimumFractionDigits: 0 }).replace('£', '')}</span>
                        </div>
                        <div className="text-xs font-bold text-slate-400">Total inclusive of all fees</div>
                    </div>

                    {/* Button */}
                    <Link href="/booking" className="flex-1">
                        <button className="flex gap-1 w-full items-center justify-center rounded-xl bg-[#0057B7] p-4 text-sm font-bold text-white shadow-lg shadow-blue-200/50 transition hover:bg-[#004494] hover:shadow-blue-300/50">
                            <span>Review & Confirm</span>
                            <Image src="/assets/icons/arrow-left.svg" width={10} height={10} alt="Arrow" className="invert rotate-180" />
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
