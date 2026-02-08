"use client";

import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShare, faHeart, faExchangeAlt, faStar, faCheckCircle } from "@fortawesome/free-solid-svg-icons";
import BookingSummary from "@/app/components/BookingSummary";

// Mock data re-import or context usage in real app
const institute = {
    name: "CES School - Cork",
    location: "United Kingdom, London",
    image: "/assets/images/institute_london.png", // Ensure this path is valid or use one from before
    rating: 4.5,
    flag: "🇬🇧"
};

export default function BookingConfirmationPage() {
    return (
        <main className="min-h-screen bg-[#F0F7FC] pb-20 pt-8" dir="ltr">
            <div className="container mx-auto px-4">

                {/* Header Navigation */}
                {/* Header Navigation */}
                <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex gap-6">
                        <button className="flex items-center gap-2 text-sm font-bold text-slate-600 transition hover:text-[#0057B7]">
                            <FontAwesomeIcon icon={faShare} />
                            <span>Share</span>
                        </button>
                        <button className="flex items-center gap-2 text-sm font-bold text-slate-600 transition hover:text-[#EF4444]">
                            <Image src="/assets/icons/heart-regular-black2.svg" width={16} height={16} alt="Save" />
                            <span>Add to Favorites</span>
                        </button>
                        <button className="flex items-center gap-2 text-sm font-bold text-slate-600 transition hover:text-[#0057B7]">
                            <Image src="/assets/icons/compare.svg" width={16} height={16} alt="Compare" />
                            <span>Add to Compare</span>
                        </button>
                    </div>

                    <Link href="/language-institutes/1" className="flex items-center gap-2 text-sm font-bold text-slate-600 transition hover:text-[#0057B7]">
                        <Image src="/assets/icons/arrow-left.svg" width={16} height={16} alt="Back" />
                        Back to Previous Page
                    </Link>
                </div>

                {/* Page Title */}
                <div className="mb-8 text-center md:text-right">
                    <div className="flex flex-col items-end">
                        <h1 className="text-3xl font-black text-slate-900 md:text-4xl">Review and Confirm Booking</h1>
                        <p className="mt-2 text-slate-500">Review booking details and contact info before sending request</p>
                    </div>
                </div>


                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">

                    {/* Main Content (Contact Form) - Left Side */}
                    <div className="lg:col-span-8">
                        <div className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100">
                            <h3 className="mb-2 text-2xl font-black text-slate-900">Contact Details</h3>
                            <p className="mb-8 text-sm text-slate-500">We will contact you via WhatsApp to confirm details and choose appropriate dates</p>

                            <form className="space-y-6">
                                <div>
                                    <label className="mb-2 block text-sm font-bold text-slate-900">Full Name <span className="text-red-500">*</span></label>
                                    <input type="text" placeholder="Enter Full Name" className="w-full rounded-xl border border-gray-200 p-4 text-sm outline-none focus:border-[#0057B7]" />
                                </div>
                                <div>
                                    <label className="mb-2 block text-sm font-bold text-slate-900">Email Address <span className="text-red-500">*</span></label>
                                    <input type="email" placeholder="Enter Email Address" className="w-full rounded-xl border border-gray-200 p-4 text-sm outline-none focus:border-[#0057B7]" />
                                </div>
                                <div>
                                    <label className="mb-2 block text-sm font-bold text-slate-900">Mobile Number <span className="text-red-500">*</span></label>
                                    <div className="flex gap-2">
                                        <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-4">
                                            <span>🇬🇧</span>
                                            <span className="text-sm font-bold">+44</span>
                                        </div>
                                        <input type="tel" placeholder="5xxxxxxx" className="w-full rounded-xl border border-gray-200 p-4 text-sm outline-none focus:border-[#0057B7]" />
                                    </div>
                                </div>

                                <button className="w-full rounded-xl bg-[#0057B7] py-4 text-center font-bold text-white shadow-lg shadow-blue-200 transition hover:bg-[#004494]">
                                    Send Request
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* Sidebar (Booking Summary) - Right Side */}
                    <div className="lg:col-span-4 space-y-6">

                        {/* Institute Header Box */}
                        <div className="rounded-3xl border border-gray-100 bg-white p-4 shadow-sm">
                            <div className="flex gap-4">
                                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl">
                                    <Image src={institute.image} fill className="object-cover" alt={institute.name} />
                                </div>
                                <div>
                                    <div className="mb-1 rounded bg-gray-100 px-2 py-1 text-[10px] font-bold text-slate-500 w-fit">Change</div>
                                    <h4 className="font-bold text-slate-900">{institute.name}</h4>
                                    <p className="text-xs text-slate-500">{institute.location}</p>
                                </div>
                            </div>
                        </div>

                        {/* Summary Details */}
                        <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
                            <h4 className="mb-4 text-lg font-black text-slate-900">Price Summary</h4>

                            {/* Re-using the breakdown style from BookingSummary but flattened */}
                            <div className="space-y-3 text-sm font-medium border-b border-gray-100 pb-4 mb-4">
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
                                    <span className="font-black">£567.45</span>
                                </div>
                                <div className="flex justify-between text-[#10B981]">
                                    <span className="font-bold">Course Discount</span>
                                    <span className="font-black">- £20.00</span>
                                </div>
                                <div className="flex justify-between text-[#10B981]">
                                    <span className="font-bold">Foundation Discount</span>
                                    <span className="font-black">- £20.00</span>
                                </div>
                                <div className="flex justify-between text-[#10B981]">
                                    <span className="font-bold">Total Discount</span>
                                    <span className="font-black">£1,930.32</span>
                                </div>
                            </div>

                            <div className="flex justify-between items-center">
                                <span className="text-sm font-bold text-slate-900">Total (Inclusive of all fees)</span>
                                <span className="text-xl font-black text-[#0057B7]">£29,486.49</span>
                            </div>
                        </div>

                        {/* Course Details */}
                        <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
                            <div className="flex justify-between items-start mb-4">
                                <h4 className="text-lg font-black text-slate-900">Course Details</h4>
                                <button className="rounded bg-gray-100 px-3 py-1 text-xs font-bold text-slate-600 hover:bg-gray-200">Change</button>
                            </div>
                            <div className="space-y-2">
                                <h5 className="font-bold text-slate-900">Semi-Intensive English Course</h5>
                                <p className="text-xs text-slate-500">Start Date: 15 March 2025</p>
                                <p className="text-xs text-slate-500">Duration: 12 Weeks</p>
                            </div>
                        </div>

                        {/* Accommodation Details */}
                        <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
                            <div className="flex justify-between items-start mb-4">
                                <h4 className="text-lg font-black text-slate-900">Accommodation Details</h4>
                                <button className="rounded bg-gray-100 px-3 py-1 text-xs font-bold text-slate-600 hover:bg-gray-200">Change</button>
                            </div>
                            <div className="space-y-2">
                                <h5 className="font-bold text-slate-900">Homestay</h5>
                                <p className="text-xs text-slate-500">Single Room - Shared Bathroom - Half Board</p>
                            </div>
                        </div>

                        {/* Additional Services */}
                        <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
                            <div className="flex justify-between items-start mb-4">
                                <h4 className="text-lg font-black text-slate-900">Additional Services</h4>
                                <button className="rounded bg-gray-100 px-3 py-1 text-xs font-bold text-slate-600 hover:bg-gray-200">Change</button>
                            </div>
                            <div className="space-y-3">
                                <div className="flex justify-between items-center">
                                    <div>
                                        <h5 className="font-bold text-slate-900">Airport Pickup</h5>
                                        <p className="text-xs text-slate-500">Heathrow Airport</p>
                                    </div>
                                    <FontAwesomeIcon icon={faCheckCircle} className="text-[#10B981]" /> // Need import
                                </div>
                                <div className="flex justify-between items-center">
                                    <div>
                                        <h5 className="font-bold text-slate-900">Visa Support</h5>
                                    </div>
                                    <FontAwesomeIcon icon={faCheckCircle} className="text-[#10B981]" />
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </main>
    );
}
