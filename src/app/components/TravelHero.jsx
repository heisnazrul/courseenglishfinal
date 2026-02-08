"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import Image from "next/image";

export default function TravelHero() {
    return (
        <section className="relative overflow-hidden bg-[#0F172A] py-20 md:py-32 lg:py-40">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="https://images.pexels.com/photos/1271619/pexels-photo-1271619.jpeg?auto=compress&cs=tinysrgb&w=1600"
                    alt="Travel Background"
                    fill
                    className="object-cover opacity-40"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A] via-[#0F172A]/80 to-transparent"></div>
            </div>

            <div className="container relative z-10 mx-auto px-4">
                <div className="max-w-2xl text-white">
                    <span className="mb-4 inline-block rounded-full bg-[#0057B7]/20 px-4 py-1.5 text-sm font-bold text-[#38BDF8] border border-[#38BDF8]/30">
                        Discover the World
                    </span>
                    <h1 className="mb-6 text-4xl font-black leading-tight md:text-6xl">
                        Plan Your <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#38BDF8] to-[#0057B7]">Dream Journey</span>
                    </h1>
                    <p className="mb-8 text-lg font-medium text-slate-300 md:text-xl leading-relaxed">
                        From flight bookings to visa assistance, we handle all the details so you can focus on making memories. Start your adventure today with Pioneers Travel.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <a href="#inquiry-form" className="flex items-center justify-center gap-2 rounded-full bg-[#0057B7] px-8 py-4 text-base font-bold text-white transition hover:bg-[#004494]">
                            <span>Start Planning</span>
                            <FontAwesomeIcon icon={faArrowRight} />
                        </a>
                        <button className="rounded-full bg-white/10 px-8 py-4 text-base font-bold text-white backdrop-blur-sm transition hover:bg-white/20">
                            View Packages
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
