"use client";

import { useMemo } from "react";
import Link from "next/link";
import ProfessionalCoursesHero from "@/app/components/ProfessionalCoursesHero";
import LanguageInstitutesSidebar from "@/app/components/LanguageInstitutesSidebar";
import ProfessionalCourseCard from "@/app/components/ProfessionalCourseCard";
import SortDropdown from "@/app/components/SortDropdown";
import { useApi } from "@/lib/courseenglishApi";
import { useCourseEnglishSettings } from "@/lib/courseenglishSettings";

// Fallback mock data
import professionalCourses from "@/data/mocks/professionalCourses.json";

export default function ProfessionalCoursesPage() {
    const { data, loading } = useApi("/courseenglish/training-and-professional-courses");
    const { data: cmsData } = useApi("/courseenglish/training-and-professional-courses/cms");
    const { currency, language, isArabic } = useCourseEnglishSettings();

    const cms = cmsData?.[language] || cmsData?.en || {};
    const heroCms = cms?.hero || {};
    const resultsCms = cms?.results || {};
    const loadMoreCms = cms?.load_more || {};

    const courses = useMemo(() => {
        const apiCourses = data?.training_courses ?? [];
        if (!apiCourses.length) return professionalCourses;
        return apiCourses.map((course) => ({
            id: course.id,
            title: (isArabic ? course.ar_title : course.title) || course.name,
            provider: (isArabic ? course.provider_ar_name : course.provider) || course.provider,
            providerAr: course.provider_ar_name,
            subject: (isArabic ? course.category_ar_name : course.category) || course.category,
            category: (isArabic ? course.category_ar_name : course.category) || course.category,
            subjectAr: course.category_ar_name,
            duration: course.duration,
            location: course.location,
            priceValue:
                currency === "SAR"
                    ? course.price_sar ?? course.price_gbp ?? course.price
                    : course.price_gbp ?? course.price_sar ?? course.price,
            currency,
            image: course.image || "/assets/hero.png",
        }));
    }, [data, currency, isArabic]);

    return (
        <main className="min-h-screen bg-[#F0F7FC]">
            <ProfessionalCoursesHero cms={heroCms} />

            <div className="container mx-auto px-4 py-8">
                {/* Header / Stats */}
                <div className="relative z-20 mb-8 flex flex-col items-start justify-between gap-4 border-b border-gray-200/60 pb-6 md:flex-row md:items-end">
                    <div>
                        <h2 className="text-2xl font-extrabold text-[#0F172A] md:text-3xl">
                            {data?.total ?? courses.length} {resultsCms.count_label || "professional courses available"}
                        </h2>
                        <p className="mt-2 text-base font-medium text-slate-500">
                            {resultsCms.step_label || "Step 1: Choose the right course for your career"}
                        </p>
                    </div>

                    {/* Sort Dropdown */}
                    <SortDropdown />
                </div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
                    {/* Sidebar - 1 Column */}
                    <div className="lg:col-span-1 h-fit">
                        <LanguageInstitutesSidebar />
                    </div>

                    {/* Cards Grid - 3 Columns */}
                    <div className="lg:col-span-3">
                        {loading ? (
                            <div className="flex justify-center py-20">
                                <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#0057B7] border-t-transparent" />
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                                {courses.map((course) => (
                                    <ProfessionalCourseCard key={course.id} course={course} isArabic={isArabic} />
                                ))}
                            </div>
                        )}

                        {/* Load More Button */}
                        {!loading && (
                            <div className="mt-12 flex justify-center">
                                <button className="flex items-center gap-2 rounded-full border-2 border-[#0057B7] bg-transparent px-8 py-3 font-bold text-[#0057B7] transition hover:bg-[#0057B7] hover:text-white">
                                    <span>{loadMoreCms.text || "Load More"}</span>
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-4 w-4">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                                    </svg>
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </main>
    );
}
