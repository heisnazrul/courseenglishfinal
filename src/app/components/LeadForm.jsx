"use client";

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPaperPlane } from '@fortawesome/free-solid-svg-icons';

export default function LeadForm({ title = "Send us a Message" }) {
    return (
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
            <h3 className="text-2xl font-black text-slate-900 mb-6">{title}</h3>

            <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1">First Name</label>
                        <input type="text" placeholder="John" className="w-full rounded-xl border border-gray-200 bg-gray-50 p-3 text-sm outline-none transition focus:border-blue-600 focus:bg-white" />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1">Last Name</label>
                        <input type="text" placeholder="Doe" className="w-full rounded-xl border border-gray-200 bg-gray-50 p-3 text-sm outline-none transition focus:border-blue-600 focus:bg-white" />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">Email Address</label>
                    <input type="email" placeholder="john@example.com" className="w-full rounded-xl border border-gray-200 bg-gray-50 p-3 text-sm outline-none transition focus:border-blue-600 focus:bg-white" />
                </div>

                <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">Phone Number</label>
                    <input type="tel" placeholder="+1 234 567 890" className="w-full rounded-xl border border-gray-200 bg-gray-50 p-3 text-sm outline-none transition focus:border-blue-600 focus:bg-white" />
                </div>

                <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">Message</label>
                    <textarea rows="4" placeholder="How can we help you?" className="w-full rounded-xl border border-gray-200 bg-gray-50 p-3 text-sm outline-none transition focus:border-blue-600 focus:bg-white"></textarea>
                </div>

                <button type="button" className="w-full py-4 rounded-xl bg-[#003B5C] text-white font-bold text-lg shadow-lg hover:bg-[#002a42] transition-colors flex items-center justify-center gap-2">
                    <span>Send Message</span>
                    <FontAwesomeIcon icon={faPaperPlane} className="text-sm" />
                </button>
            </form>
        </div>
    );
}
