"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { faPaperPlane } from "@fortawesome/free-solid-svg-icons";

export default function TravelInquiryForm() {
    return (
        <section id="inquiry-form" className="py-16 md:py-24">
            <div className="container mx-auto px-4">
                <div className="mx-auto max-w-4xl overflow-hidden rounded-3xl bg-white shadow-xl sm:grid sm:grid-cols-2">

                    {/* Left Side: Contact Info & CTA */}
                    <div className="bg-[#0057B7] p-8 text-white sm:p-12 flex flex-col justify-between">
                        <div>
                            <h2 className="mb-4 text-3xl font-black">Plan Your Trip</h2>
                            <p className="mb-6 opacity-90">
                                Fill out the form and our travel experts will contact you to arrange the perfect trip tailored to your needs.
                            </p>
                            <div className="space-y-4">
                                <div className="flex items-start gap-4">
                                    <div className="mt-1 h-2 w-2 rounded-full bg-white opacity-50"></div>
                                    <p className="font-medium">Direct flight bookings worldwide</p>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="mt-1 h-2 w-2 rounded-full bg-white opacity-50"></div>
                                    <p className="font-medium">Premium hotel reservations</p>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="mt-1 h-2 w-2 rounded-full bg-white opacity-50"></div>
                                    <p className="font-medium">Hassle-free visa assistance</p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-12">
                            <p className="mb-2 text-sm font-semibold opacity-75">Prefer to chat?</p>
                            <a
                                href="https://wa.me/1234567890" // Replace with actual number
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center gap-2 rounded-xl bg-[#25D366] py-3 font-bold text-white transition hover:bg-[#20bd5a]"
                            >
                                <FontAwesomeIcon icon={faWhatsapp} className="h-5 w-5" />
                                <span>Chat on WhatsApp</span>
                            </a>
                        </div>
                    </div>

                    {/* Right Side: Form */}
                    <div className="p-8 sm:p-12">
                        <form className="space-y-5">
                            <div>
                                <label className="mb-1 block text-sm font-bold text-slate-700">Full Name</label>
                                <input
                                    type="text"
                                    placeholder="Your Name"
                                    className="w-full rounded-xl border border-gray-200 bg-gray-50 p-3 text-sm outline-none transition focus:border-[#0057B7] focus:bg-white"
                                />
                            </div>
                            <div>
                                <label className="mb-1 block text-sm font-bold text-slate-700">Phone Number</label>
                                <input
                                    type="tel"
                                    placeholder="+1 234 567 890"
                                    className="w-full rounded-xl border border-gray-200 bg-gray-50 p-3 text-sm outline-none transition focus:border-[#0057B7] focus:bg-white"
                                />
                            </div>
                            <div>
                                <label className="mb-1 block text-sm font-bold text-slate-700">Destination</label>
                                <input
                                    type="text"
                                    placeholder="e.g. London, Dubai, Paris"
                                    className="w-full rounded-xl border border-gray-200 bg-gray-50 p-3 text-sm outline-none transition focus:border-[#0057B7] focus:bg-white"
                                />
                            </div>
                            <div>
                                <label className="mb-1 block text-sm font-bold text-slate-700">Travel Date (Optional)</label>
                                <input
                                    type="date"
                                    className="w-full rounded-xl border border-gray-200 bg-gray-50 p-3 text-sm outline-none transition focus:border-[#0057B7] focus:bg-white text-gray-500"
                                />
                            </div>
                            <div>
                                <label className="mb-1 block text-sm font-bold text-slate-700">Requirements / Message</label>
                                <textarea
                                    rows="3"
                                    placeholder="Tell us more about your trip..."
                                    className="w-full rounded-xl border border-gray-200 bg-gray-50 p-3 text-sm outline-none transition focus:border-[#0057B7] focus:bg-white"
                                ></textarea>
                            </div>

                            <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F172A] py-3 font-bold text-white transition hover:bg-[#1E293B]">
                                <span>Send Request</span>
                                <FontAwesomeIcon icon={faPaperPlane} className="h-4 w-4" />
                            </button>
                        </form>
                    </div>

                </div>
            </div>
        </section>
    );
}
