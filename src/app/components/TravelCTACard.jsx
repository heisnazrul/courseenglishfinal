"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { faPhone, faEnvelope } from "@fortawesome/free-solid-svg-icons";

export default function TravelCTACard() {
    return (
        <section className="relative z-20 -mt-16 px-4">
            <div className="container mx-auto">
                <div className="mx-auto max-w-5xl rounded-3xl bg-white p-8 shadow-xl border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-6">

                    {/* Text Content */}
                    <div className="text-center md:text-left">
                        <h3 className="text-2xl font-black text-slate-900">Ready to plan your trip?</h3>
                        <p className="mt-1 text-slate-500 font-medium">Get a free consultation with our travel experts today.</p>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                        <a
                            href="https://wa.me/1234567890"
                            target="_blank"
                            className="flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-3 font-bold text-white transition hover:bg-[#20bd5a]"
                        >
                            <FontAwesomeIcon icon={faWhatsapp} className="h-5 w-5" />
                            <span>WhatsApp</span>
                        </a>

                        <a
                            href="tel:+1234567890"
                            className="flex items-center justify-center gap-2 rounded-xl bg-slate-100 px-6 py-3 font-bold text-slate-700 transition hover:bg-slate-200"
                        >
                            <FontAwesomeIcon icon={faPhone} className="h-4 w-4" />
                            <span>Call Us</span>
                        </a>

                        <a
                            href="#inquiry-form"
                            className="flex items-center justify-center gap-2 rounded-xl border-2 border-[#0057B7] px-6 py-3 font-bold text-[#0057B7] transition hover:bg-[#0057B7] hover:text-white"
                        >
                            <FontAwesomeIcon icon={faEnvelope} className="h-4 w-4" />
                            <span>Inquire Now</span>
                        </a>
                    </div>

                </div>
            </div>
        </section>
    );
}
