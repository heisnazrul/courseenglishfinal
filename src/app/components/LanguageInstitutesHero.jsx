"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch } from "@fortawesome/free-solid-svg-icons";

export default function LanguageInstitutesHero() {
    return (
        <section className="relative flex flex-col items-center justify-center bg-gradient-to-b from-[#E0EFF8] to-[#F0F7FC] px-4 py-20 text-center md:py-28">
            {/* Headings */}
            <h1 className="mb-4 text-3xl font-extrabold text-[#0F172A] md:text-5xl">
                Discover the Best Language <br /> Institutes Worldwide
            </h1>
            <p className="mb-12 text-lg text-[#64748B] md:text-xl">
                A curated selection of the best accredited language institutes.
            </p>

            {/* Search Bar Container */}
            <div className="w-full max-w-5xl rounded-full bg-white px-4 py-3 shadow-lg md:px-6">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

                    {/* 1. Destination */}
                    <div className="flex flex-1 flex-col border-b border-gray-100 pb-2 text-left md:border-b-0 md:border-r md:pb-0 md:pr-4">
                        <label className="text-xs font-bold text-[#0F172A]">Destination</label>
                        <input
                            type="text"
                            placeholder="Country, city, or institute"
                            className="mt-1 w-full text-left text-sm text-gray-500 outline-none placeholder:text-gray-400"
                        />
                    </div>

                    {/* 2. Course Type */}
                    <div className="flex flex-1 flex-col border-b border-gray-100 pb-2 text-left md:border-b-0 md:border-r md:pb-0 md:px-4">
                        <label className="text-xs font-bold text-[#0F172A]">Course Type</label>
                        <select className="mt-1 w-full appearance-none bg-transparent text-left text-sm text-gray-500 outline-none">
                            <option value="">Select course type</option>
                            <option value="general">General Language</option>
                            <option value="business">Business Language</option>
                            <option value="exam">Exam Preparation</option>
                        </select>
                    </div>

                    {/* 3. Number of Weeks */}
                    <div className="flex flex-1 flex-col border-b border-gray-100 pb-2 text-left md:border-b-0 md:border-r md:pb-0 md:px-4">
                        <label className="text-xs font-bold text-[#0F172A]">Duration</label>
                        <select className="mt-1 w-full appearance-none bg-transparent text-left text-sm text-gray-500 outline-none">
                            <option value="">Select duration</option>
                            {Array.from({ length: 52 }, (_, i) => (
                                <option key={i} value={i + 1}>{i + 1} Week{i !== 0 ? 's' : ''}</option>
                            ))}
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
