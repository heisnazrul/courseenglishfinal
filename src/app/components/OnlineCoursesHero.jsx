"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch } from "@fortawesome/free-solid-svg-icons";
import FilterDropdown from "@/app/components/FilterDropdown";
import FilterDatePicker from "@/app/components/FilterDatePicker";

export default function OnlineCoursesHero({ cms = {} }) {
    const heading = cms.heading || "Master English Online from Anywhere";
    const subheading = cms.subheading || "Flexible, accredited online courses designed for your success.";
    return (
        <section className="relative flex flex-col items-center justify-center bg-gradient-to-b from-[#E0EFF8] to-[#F0F7FC] px-4 py-20 text-center md:py-28">
            {/* Headings */}
            <h1 className="mb-4 text-3xl font-extrabold text-[#0F172A] md:text-5xl">
                {heading}
            </h1>
            <p className="mb-12 text-lg text-[#64748B] md:text-xl">
                {subheading}
            </p>

            {/* Search Bar Container */}
            <div className="w-full max-w-6xl rounded-xl bg-white px-6 py-6 shadow-lg md:px-6">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

                    {/* 1. Course Type */}
                    <div className="flex flex-1 flex-col border-b border-gray-100 pb-2 md:border-b-0 md:border-r md:pb-0 md:pr-4">
                        <FilterDropdown
                            label={cms.level_label || "Course Level"}
                            placeholder={cms.level_placeholder || "Select level"}
                            options={cms.level_options || ["Beginner (A1-A2)", "Intermediate (B1-B2)", "Advanced (C1-C2)"]}
                        />
                    </div>

                    {/* 2. Focus Area */}
                    <div className="flex flex-1 flex-col border-b border-gray-100 pb-2 md:border-b-0 md:border-r md:pb-0 md:px-4">
                        <FilterDropdown
                            label={cms.focus_label || "Focus Area"}
                            placeholder={cms.focus_placeholder || "Select focus"}
                            options={cms.focus_options || ["General English", "Business English", "IELTS/TOEFL Prep", "English for Kids"]}
                        />
                    </div>

                    {/* 3. Schedule */}
                    <div className="flex flex-1 flex-col border-b border-gray-100 pb-2 md:border-b-0 md:border-r md:pb-0 md:px-4">
                        <FilterDropdown
                            label={cms.schedule_label || "Schedule"}
                            placeholder={cms.schedule_placeholder || "Select time"}
                            options={cms.schedule_options || ["Morning", "Afternoon", "Evening", "Weekend"]}
                        />
                    </div>

                    {/* 4. Start Date */}
                    <div className="flex flex-1 flex-col md:px-4">
                        <FilterDatePicker
                            label={cms.start_label || "Start Date"}
                            placeholder={cms.start_placeholder || "Select start date"}
                        />
                    </div>

                    {/* Search Button */}
                    <div className="flex justify-center md:justify-end">
                        <button
                            className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0057B7] text-white transition hover:bg-[#004494]"
                            aria-label={cms.search_aria || "Search"}
                        >
                            <FontAwesomeIcon icon={faSearch} className="h-5 w-5" />
                        </button>
                    </div>

                </div>
            </div>
        </section>
    );
}
