"use client";

import { useEffect, useState, use } from "react";
import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart, faShare, faExchangeAlt, faStar, faSignal, faUser, faClock, faBookOpen, faCheckCircle } from "@fortawesome/free-solid-svg-icons";
import InstituteSidebar from "@/app/components/InstituteSidebar";
// import mock data (in real app, fetch by ID)
import institutes from "@/data/mocks/institutes.json";

export default function InstituteDetailPage({ params }) {
    const { slug } = use(params);
    const [institute, setInstitute] = useState(null);
    const [selectedCourseId, setSelectedCourseId] = useState("c1");
    const [selectedAccommodationId, setSelectedAccommodationId] = useState("no-acc");

    useEffect(() => {
        // Simulate fetch
        const found = institutes.find(i => i.id == slug) || institutes[0];
        setInstitute(found);
    }, [slug]);

    if (!institute) return <div className="p-10 text-center">Loading...</div>;

    return (
        <main className="min-h-screen bg-[#F0F7FC] pb-20 pt-8" dir="ltr">
            <div className="container mx-auto px-4">

                {/* Top Nav */}
                <div className="mb-6 flex items-center justify-between">
                    <Link href="/language-institutes" className="flex items-center gap-2 text-sm font-bold text-slate-600 transition hover:text-[#0057B7]">
                        <Image src="/assets/icons/arrow-left.svg" width={16} height={16} alt="Back" />
                        Back to List
                    </Link>

                    <div className="flex gap-6">
                        <button className="flex items-center gap-2 text-sm font-bold text-slate-600 transition hover:text-[#0057B7]">
                            <Image src="/assets/icons/compare.svg" width={16} height={16} alt="Compare" />
                            <span>Compare</span>
                        </button>
                        <button className="flex items-center gap-2 text-sm font-bold text-slate-600 transition hover:text-[#EF4444]">
                            <Image src="/assets/icons/heart-regular-black2.svg" width={16} height={16} alt="Save" />
                            <span>Save</span>
                        </button>
                        <button className="flex items-center gap-2 text-sm font-bold text-slate-600 transition hover:text-[#0057B7]">
                            <FontAwesomeIcon icon={faShare} className="text-lg" />
                            <span>Share</span>
                        </button>
                    </div>
                </div>

                {/* Title Header */}
                <div className="mb-8 flex flex-col items-start gap-2 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h1 className="text-3xl font-black text-slate-900 md:text-4xl">{institute.name}</h1>
                        <div className="mt-2 flex items-center gap-2 text-sm font-bold text-slate-500">
                            <span className="flex items-center gap-1 text-[#F59E0B]"><FontAwesomeIcon icon={faStar} /> {institute.rating}</span>
                            <span>•</span>
                            <span>{institute.location}</span>
                            <span className="text-xl">{institute.flag}</span>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">

                    {/* Main Content (Left) */}
                    <div className="lg:col-span-8 space-y-8">

                        {/* Description & Gallery */}
                        <div className="rounded-3xl bg-white p-6 shadow-sm border border-gray-100 flex flex-col md:flex-row gap-6">
                            <div className="flex-1 space-y-4">
                                <p className="text-sm leading-relaxed text-slate-600">
                                    {institute.description || "Experience world-class education in a supportive environment. Our institute offers state-of-the-art facilities and expert teachers to help you achieve your language goals."}
                                </p>
                                {/* Logos placeholder */}
                                <div className="flex gap-4 pt-2 opacity-60 grayscale">
                                    <div className="h-8 w-20 bg-gray-200 rounded"></div>
                                    <div className="h-8 w-20 bg-gray-200 rounded"></div>
                                    <div className="h-8 w-20 bg-gray-200 rounded"></div>
                                </div>
                            </div>
                            <div className="relative h-64 w-full md:w-1/2 overflow-hidden rounded-2xl">
                                <Image src={institute.image} fill className="object-cover" alt="Main" />
                                {/* Dots placeholder */}
                                <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5">
                                    <div className="h-1.5 w-1.5 rounded-full bg-white"></div>
                                    <div className="h-1.5 w-1.5 rounded-full bg-white/50"></div>
                                    <div className="h-1.5 w-1.5 rounded-full bg-white/50"></div>
                                </div>
                            </div>
                        </div>

                        {/* Step 1: Choose Course */}
                        {/* Step 1: Choose Course */}
                        <div>
                            <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                                <h3 className="text-xl font-black text-slate-900">Step 1: Choose the Suitable Course</h3>

                                <div className="flex gap-4 w-full md:w-auto">
                                    <div>
                                        {/* <label className="mb-1 block text-xs font-bold text-slate-500">Start Date</label> */}
                                        <select className="w-full md:w-40 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 outline-none focus:border-[#0057B7]">
                                            <option>Mon, 06 May</option>
                                            <option>Mon, 13 May</option>
                                            <option>Mon, 20 May</option>
                                        </select>
                                    </div>
                                    <div>
                                        {/* <label className="mb-1 block text-xs font-bold text-slate-500">Duration</label> */}
                                        <select className="w-full md:w-40 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 outline-none focus:border-[#0057B7]">
                                            {[1, 2, 4, 8, 12, 24, 36, 48].map(w => (
                                                <option key={w} value={w}>{w} Weeks</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            </div>
                            <div className="space-y-4">
                                {(institute.courses || []).map((course) => (
                                    <label key={course.id} className={`block cursor-pointer rounded-2xl border-2 p-5 transition-all ${selectedCourseId === course.id ? 'border-[#0057B7] bg-[#F0F7FC]' : 'border-gray-100 bg-white hover:border-gray-200'}`}>
                                        <div className="flex items-start gap-4">
                                            {/* Radio */}
                                            <div className="mt-1 flex-none">
                                                <Image
                                                    src={selectedCourseId === course.id ? "/assets/icons/selected-blue.svg" : "/assets/icons/selected-null.svg"}
                                                    width={24}
                                                    height={24}
                                                    alt={selectedCourseId === course.id ? "Selected" : "Select"}
                                                />
                                            </div>

                                            <div className="flex-1">
                                                <div className="flex justify-between items-start mb-2">
                                                    <div>
                                                        <div className="flex items-center gap-2">
                                                            <h4 className="text-lg font-bold text-slate-900">{course.name}</h4>
                                                            {course.tag && <span className="rounded bg-[#10B981] px-2 py-0.5 text-[10px] font-bold text-white">{course.tag}</span>}
                                                        </div>
                                                        <div className="mt-2 flex flex-wrap gap-4 text-xs font-bold text-slate-500">
                                                            <span className="flex items-center gap-1"><FontAwesomeIcon icon={faBookOpen} className="text-[#0057B7]" /> {course.lessons} Lessons/week</span>
                                                            <span className="flex items-center gap-1"><FontAwesomeIcon icon={faClock} className="text-[#0057B7]" /> {course.hours} Hours</span>
                                                            <span className="flex items-center gap-1"><FontAwesomeIcon icon={faUser} className="text-[#0057B7]" /> {course.min_age}+ Age</span>
                                                            <span className="flex items-center gap-1"><FontAwesomeIcon icon={faSignal} className="text-[#0057B7]" /> {course.level}</span>
                                                        </div>
                                                    </div>
                                                    <div className="text-right">
                                                        <div className="text-xl font-black text-slate-900">
                                                            {course.price.toLocaleString('en-GB', { style: 'currency', currency: 'GBP', minimumFractionDigits: 0 })}
                                                        </div>
                                                        <div className="text-xs text-slate-400 line-through">
                                                            {course.old_price.toLocaleString('en-GB', { style: 'currency', currency: 'GBP', minimumFractionDigits: 0 })}
                                                        </div>
                                                        <div className="text-xs text-slate-500">/ week</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <input type="radio" name="course" className="hidden" value={course.id} checked={selectedCourseId === course.id} onChange={() => setSelectedCourseId(course.id)} />
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Step 2: Choose Accommodation */}
                        {/* Step 2: Choose Accommodation */}
                        <div>
                            <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                                <h3 className="text-xl font-black text-slate-900">Choose Accommodation <span className="text-sm font-normal text-slate-500">(Optional)</span></h3>

                                <div className="flex gap-4 w-full md:w-auto">
                                    <div>
                                        {/* <label className="mb-1 block text-xs font-bold text-slate-500">Age</label> */}
                                        <select className="w-full md:w-40 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 outline-none focus:border-[#0057B7]">
                                            <option>Age: 16-18</option>
                                            <option>Age: 18-25</option>
                                            <option>Age: 25+</option>
                                        </select>
                                    </div>
                                    <div>
                                        {/* <label className="mb-1 block text-xs font-bold text-slate-500">Duration</label> */}
                                        <select className="w-full md:w-40 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 outline-none focus:border-[#0057B7]">
                                            {[1, 2, 4, 8, 12, 24, 36, 48].map(w => (
                                                <option key={w} value={w}>{w} Weeks</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <label className={`block cursor-pointer rounded-2xl border-2 p-5 transition-all ${selectedAccommodationId === 'no-acc' ? 'border-[#0057B7] bg-[#F0F7FC]' : 'border-gray-100 bg-white hover:border-gray-200'}`}>
                                    <div className="flex items-start gap-4">
                                        <div className="mt-1 flex-none">
                                            <Image
                                                src={selectedAccommodationId === 'no-acc' ? "/assets/icons/selected-blue.svg" : "/assets/icons/selected-null.svg"}
                                                width={24}
                                                height={24}
                                                alt={selectedAccommodationId === 'no-acc' ? "Selected" : "Select"}
                                            />
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="font-bold text-slate-900">No Accommodation</h4>
                                            <p className="text-sm text-slate-500">Select this if you have arranged your own stay.</p>
                                        </div>
                                    </div>
                                    <input type="radio" name="accommodation" className="hidden" checked={selectedAccommodationId === 'no-acc'} onChange={() => setSelectedAccommodationId('no-acc')} />
                                </label>

                                {(institute.accommodation || []).map((acc) => (
                                    <label key={acc.id} className={`block cursor-pointer rounded-2xl border-2 p-5 transition-all ${selectedAccommodationId === acc.id ? 'border-[#0057B7] bg-[#F0F7FC]' : 'border-gray-100 bg-white hover:border-gray-200'}`}>
                                        <div className="flex items-start gap-4">
                                            <div className="mt-1 flex-none">
                                                <Image
                                                    src={selectedAccommodationId === acc.id ? "/assets/icons/selected-blue.svg" : "/assets/icons/selected-null.svg"}
                                                    width={24}
                                                    height={24}
                                                    alt={selectedAccommodationId === acc.id ? "Selected" : "Select"}
                                                />
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex justify-between items-start mb-2">
                                                    <div>
                                                        <div className="flex items-center gap-2">
                                                            <h4 className="text-lg font-bold text-slate-900">{acc.name}</h4>
                                                            {acc.tag && <span className="rounded bg-[#10B981] px-2 py-0.5 text-[10px] font-bold text-white">{acc.tag}</span>}
                                                        </div>
                                                        <div className="mt-2 flex flex-wrap gap-4 text-xs font-bold text-slate-500">
                                                            {(acc.features || []).map((feature, idx) => (
                                                                <span key={idx} className="flex items-center gap-1"><FontAwesomeIcon icon={faCheckCircle} className="text-slate-400" /> {feature}</span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                    <div className="text-right">
                                                        <div className="text-xl font-black text-slate-900">
                                                            {acc.price && acc.price.toLocaleString('en-GB', { style: 'currency', currency: 'GBP', minimumFractionDigits: 0 })}
                                                        </div>
                                                        <div className="text-xs text-slate-400 line-through">
                                                            {acc.price && (acc.price * 1.2).toLocaleString('en-GB', { style: 'currency', currency: 'GBP', minimumFractionDigits: 0 })}
                                                        </div>
                                                        <div className="text-xs text-slate-500">/ week</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <input type="radio" name="accommodation" className="hidden" value={acc.id} checked={selectedAccommodationId === acc.id} onChange={() => setSelectedAccommodationId(acc.id)} />
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Additional Options */}
                        {(institute.extra_options || []).length > 0 && (
                            <div>
                                <h3 className="mb-4 text-xl font-black text-slate-900">Additional Options</h3>
                                <div className="space-y-4">
                                    {institute.extra_options.map((option) => (
                                        <div key={option.id} className="flex items-center justify-between rounded-2xl border border-gray-100 bg-white p-5">
                                            <div className="flex items-center gap-4">
                                                <div className="h-6 w-6 rounded-full border-2 border-gray-300"></div>
                                                <div>
                                                    <h4 className="font-bold text-slate-900">{option.name}</h4>
                                                    <p className="text-xs text-slate-500">{option.info}</p>
                                                </div>
                                            </div>
                                            <div className="font-bold text-slate-900">
                                                {option.price && option.price.toLocaleString('en-GB', { style: 'currency', currency: 'GBP', minimumFractionDigits: 0 })}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}



                    </div>

                    {/* Sidebar (Right) */}
                    <div className="lg:col-span-4">
                        <InstituteSidebar institute={institute} />
                    </div>
                </div>

            </div>

        </main >
    );
}
