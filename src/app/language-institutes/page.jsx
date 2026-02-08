import Link from "next/link";
import LanguageInstitutesHero from "@/app/components/LanguageInstitutesHero";
import LanguageInstitutesSidebar from "@/app/components/LanguageInstitutesSidebar";
import InstituteCard from "@/app/components/InstituteCard";

// Import mock data
import institutes from "@/data/mocks/institutes.json";

export default function LanguageInstitutesPage() {
    return (
        // Updated background color to #F0F7FC to match Hero's bottom gradient
        <main dir="ltr" className="min-h-screen bg-[#F0F7FC]">
            <LanguageInstitutesHero />

            <div className="container mx-auto px-4 py-8">

                {/* Header / Stats - Moved OUTSIDE the grid to span full width */}
                <div className="mb-8 flex flex-col items-start justify-between gap-4 border-b border-gray-200/60 pb-6 md:flex-row md:items-end">
                    <div>
                        <h2 className="text-2xl font-extrabold text-[#0F172A] md:text-3xl">
                            {institutes.length} institutes available based on your choice
                        </h2>
                        <p className="mt-2 text-base font-medium text-slate-500">Step 1: Choose the right institute for you</p>
                    </div>

                    {/* Sort Dropdown */}
                    <div className="flex items-center gap-3">
                        <span className="text-sm font-medium text-slate-500">Sort by:</span>
                        <div className="relative">
                            <select className="appearance-none rounded-lg border border-gray-200 bg-white pl-4 pr-10 py-2.5 text-sm font-bold text-slate-700 shadow-sm outline-none transition hover:border-[#0057B7] focus:border-[#0057B7] focus:ring-1 focus:ring-[#0057B7]">
                                <option>Most Popular</option>
                                <option>Price: Low to High</option>
                                <option>Price: High to Low</option>
                                <option>Rating</option>
                            </select>
                            <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="h-4 w-4">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
                    {/* Sidebar - 1 Column */}
                    <div className="lg:col-span-1 h-fit">
                        <LanguageInstitutesSidebar />
                    </div>

                    {/* Cards Grid - 3 Columns */}
                    <div className="lg:col-span-3">
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                            {institutes.map((institute) => (
                                <InstituteCard key={institute.id} institute={institute} />
                            ))}
                            {/* Repeat mock data for demo */}
                            {institutes.map((institute) => (
                                <InstituteCard key={`copy-${institute.id}`} institute={institute} />
                            ))}
                        </div>

                        {/* Load More Button */}
                        <div className="mt-12 flex justify-center">
                            <button className="flex items-center gap-2 rounded-full border-2 border-[#0057B7] bg-transparent px-8 py-3 font-bold text-[#0057B7] transition hover:bg-[#0057B7] hover:text-white">
                                <span>Load More</span>
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-4 w-4">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
