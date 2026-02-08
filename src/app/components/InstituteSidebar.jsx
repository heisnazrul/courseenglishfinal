"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShare } from "@fortawesome/free-solid-svg-icons";
import BookingSummary from "@/app/components/BookingSummary";

export default function InstituteSidebar({ institute }) {
    return (
        <div className="sticky top-4 space-y-6">
            <BookingSummary institute={institute} />

            {/* Inquiry Section */}
            <div className="rounded-2xl border border-gray-200 bg-[#F0FDF4] p-6 text-center shadow-sm">
                <div className="flex justify-center mb-3">
                    <div className="h-12 w-12 rounded-full bg-[#E3FCEF] flex items-center justify-center text-[#25D366]">
                        <FontAwesomeIcon icon={faShare} className="text-xl" />
                    </div>
                </div>
                <h4 className="text-lg font-black text-slate-900 mb-2">Have a Question?</h4>
                <p className="mb-4 text-sm text-slate-600 leading-relaxed">Do you have questions or need more info about this course?</p>
                <button className="w-full inline-flex justify-center items-center gap-2 rounded-xl bg-[#25D366] px-6 py-3 font-bold text-white transition hover:bg-[#128C7E] shadow-lg shadow-green-200">
                    <FontAwesomeIcon icon={faShare} />
                    Chat via WhatsApp
                </button>
            </div>
        </div>
    );
}
