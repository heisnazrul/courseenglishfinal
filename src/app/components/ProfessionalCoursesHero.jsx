"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch } from "@fortawesome/free-solid-svg-icons";
import DestinationDropdown from "@/app/components/DestinationDropdown";
import FilterDropdown from "@/app/components/FilterDropdown";
import FilterDatePicker from "@/app/components/FilterDatePicker";

export default function ProfessionalCoursesHero({ cms = {} }) {
    const heading = cms.heading || "Advance Your Career with Professional Courses";
    const subheading = cms.subheading || "Gain Accredited Certificates and Specialized Skills.";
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

                    {/* 1. Subject */}
                    <div className="flex flex-1 flex-col border-b border-gray-100 pb-2 text-left md:border-b-0 md:border-r md:pb-0 md:pr-4">
                        <FilterDropdown
                            label={cms.subject_label || "Subject"}
                            placeholder={cms.subject_placeholder || "Select subject"}
                            options={cms.subject_options || ["Management", "Marketing", "IT & Tech", "Finance"]}
                        />
                    </div>

                    {/* 2. Destination */}
                    <div className="flex flex-1 flex-col border-b border-gray-100 pb-2 text-left md:border-b-0 md:border-r md:pb-0 md:px-4">
                        <DestinationDropdown
                            label={cms.location_label || "Location"}
                            placeholder={cms.location_placeholder || "City or Online"}
                        />
                    </div>

                    {/* 3. Duration */}
                    <div className="flex flex-1 flex-col border-b border-gray-100 pb-2 text-left md:border-b-0 md:border-r md:pb-0 md:px-4">
                        <FilterDropdown
                            label={cms.duration_label || "Duration"}
                            placeholder={cms.duration_placeholder || "Select duration"}
                            options={cms.duration_options || ["Short (1-5 days)", "Medium (1-4 weeks)", "Long (1+ month)"]}
                        />
                    </div>

                    {/* 4. Start Date */}
                    <div className="flex flex-1 flex-col text-left md:px-4">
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
