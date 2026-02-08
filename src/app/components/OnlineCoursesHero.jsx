"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch } from "@fortawesome/free-solid-svg-icons";

export default function OnlineCoursesHero() {
    return (
        <section className="relative flex flex-col items-center justify-center bg-gradient-to-b from-[#E0EFF8] to-[#F0F7FC] px-4 py-20 text-center md:py-28">
            {/* Headings */}
            <h1 className="mb-4 text-3xl font-extrabold text-[#0F172A] md:text-5xl">
                Master English Online <br /> from Anywhere
            </h1>
            <p className="mb-12 text-lg text-[#64748B] md:text-xl">
                Flexible, accredited online courses designed for your success.
            </p>

            {/* Search Bar Container */}
            <div className="w-full max-w-5xl rounded-full bg-white px-4 py-3 shadow-lg md:px-6">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

                    {/* 1. Course Type */}
                    <div className="flex flex-1 flex-col border-b border-gray-100 pb-2 text-left md:border-b-0 md:border-r md:pb-0 md:pr-4">
                        <label className="text-xs font-bold text-[#0F172A]">Course Level</label>
                        <select className="mt-1 w-full appearance-none bg-transparent text-left text-sm text-gray-500 outline-none">
                            <option value="">Select level</option>
                            <option value="beginner">Beginner (A1-A2)</option>
                            <option value="intermediate">Intermediate (B1-B2)</option>
                            <option value="advanced">Advanced (C1-C2)</option>
                        </select>
                    </div>

                    {/* 2. Focus Area */}
                    <div className="flex flex-1 flex-col border-b border-gray-100 pb-2 text-left md:border-b-0 md:border-r md:pb-0 md:px-4">
                        <label className="text-xs font-bold text-[#0F172A]">Focus Area</label>
                        <select className="mt-1 w-full appearance-none bg-transparent text-left text-sm text-gray-500 outline-none">
                            <option value="">Select focus</option>
                            <option value="general">General English</option>
                            <option value="business">Business English</option>
                            <option value="exam">IELTS/TOEFL Prep</option>
                            <option value="kids">English for Kids</option>
                        </select>
                    </div>

                    {/* 3. Schedule */}
                    <div className="flex flex-1 flex-col border-b border-gray-100 pb-2 text-left md:border-b-0 md:border-r md:pb-0 md:px-4">
                        <label className="text-xs font-bold text-[#0F172A]">Schedule</label>
                        <select className="mt-1 w-full appearance-none bg-transparent text-left text-sm text-gray-500 outline-none">
                            <option value="">Select time</option>
                            <option value="morning">Morning</option>
                            <option value="afternoon">Afternoon</option>
                            <option value="evening">Evening</option>
                            <option value="weekend">Weekend</option>
                        </select>
                    </div>

                    {/* 4. Start Date */}
                    <div className="flex flex-1 flex-col text-left md:px-4">
                        <label className="text-xs font-bold text-[#0F172A]">Start Date</label>
                        <input
                            type="date"
                            className="mt-1 w-full text-left text-sm text-gray-500 outline-none"
                            placeholder="Select start date"
                        />
                    </div>

                    {/* Search Button */}
                    <div className="flex justify-center md:justify-end">
                        <button
                            className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0057B7] text-white transition hover:bg-[#004494]"
                            aria-label="Search"
                        >
                            <FontAwesomeIcon icon={faSearch} className="h-5 w-5" />
                        </button>
                    </div>

                </div>
            </div>
        </section>
    );
}
