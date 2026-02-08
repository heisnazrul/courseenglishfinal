"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch } from "@fortawesome/free-solid-svg-icons";

export default function ProfessionalCoursesHero() {
    return (
        <section className="relative flex flex-col items-center justify-center bg-gradient-to-b from-[#E0EFF8] to-[#F0F7FC] px-4 py-20 text-center md:py-28">
            {/* Headings */}
            <h1 className="mb-4 text-3xl font-extrabold text-[#0F172A] md:text-5xl">
                Advance Your Career with <br /> Professional Courses
            </h1>
            <p className="mb-12 text-lg text-[#64748B] md:text-xl">
                Gain Accredited Certificates and Specialized Skills.
            </p>

            {/* Search Bar Container */}
            <div className="w-full max-w-5xl rounded-full bg-white px-4 py-3 shadow-lg md:px-6">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

                    {/* 1. Subject */}
                    <div className="flex flex-1 flex-col border-b border-gray-100 pb-2 text-left md:border-b-0 md:border-r md:pb-0 md:pr-4">
                        <label className="text-xs font-bold text-[#0F172A]">Subject</label>
                        <select className="mt-1 w-full appearance-none bg-transparent text-left text-sm text-gray-500 outline-none">
                            <option value="">Select subject</option>
                            <option value="management">Management</option>
                            <option value="marketing">Marketing</option>
                            <option value="it">IT & Tech</option>
                            <option value="finance">Finance</option>
                        </select>
                    </div>

                    {/* 2. Destination */}
                    <div className="flex flex-1 flex-col border-b border-gray-100 pb-2 text-left md:border-b-0 md:border-r md:pb-0 md:px-4">
                        <label className="text-xs font-bold text-[#0F172A]">Location</label>
                        <input
                            type="text"
                            placeholder="City or Online"
                            className="mt-1 w-full text-left text-sm text-gray-500 outline-none placeholder:text-gray-400"
                        />
                    </div>

                    {/* 3. Duration */}
                    <div className="flex flex-1 flex-col border-b border-gray-100 pb-2 text-left md:border-b-0 md:border-r md:pb-0 md:px-4">
                        <label className="text-xs font-bold text-[#0F172A]">Duration</label>
                        <select className="mt-1 w-full appearance-none bg-transparent text-left text-sm text-gray-500 outline-none">
                            <option value="">Select duration</option>
                            <option value="short">Short (1-5 days)</option>
                            <option value="medium">Medium (1-4 weeks)</option>
                            <option value="long">Long (1+ month)</option>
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
