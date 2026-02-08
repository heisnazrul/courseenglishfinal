"use client";

import Image from "next/image";

const destinations = [
    {
        name: "London, UK",
        image: "https://images.pexels.com/photos/460672/pexels-photo-460672.jpeg?auto=compress&cs=tinysrgb&w=800",
        price: "From £599",
        tag: "Popular"
    },
    {
        name: "Paris, France",
        image: "https://images.pexels.com/photos/1850619/pexels-photo-1850619.jpeg?auto=compress&cs=tinysrgb&w=800",
        price: "From £450",
        tag: "Romance"
    },
    {
        name: "Dubai, UAE",
        image: "https://images.pexels.com/photos/325185/pexels-photo-325185.jpeg?auto=compress&cs=tinysrgb&w=800",
        price: "From £799",
        tag: "Luxury"
    },
    {
        name: "Istanbul, Turkey",
        image: "https://images.pexels.com/photos/3566139/pexels-photo-3566139.jpeg?auto=compress&cs=tinysrgb&w=800",
        price: "From £399",
        tag: "Culture"
    }
];

export default function TravelDestinations() {
    return (
        <section className="py-20 bg-[#F8FAFC]">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
                    <div>
                        <span className="text-[#0057B7] font-bold tracking-wider uppercase text-sm">Top Destinations</span>
                        <h2 className="mt-2 text-3xl font-black text-slate-900 md:text-4xl">Trending Holiday Spots</h2>
                    </div>
                    <button className="hidden md:block text-[#0057B7] font-bold hover:underline">View All Destinations →</button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {destinations.map((dest, idx) => (
                        <div key={idx} className="group relative h-[400px] overflow-hidden rounded-3xl cursor-pointer">
                            <Image
                                src={dest.image}
                                alt={dest.name}
                                fill
                                className="object-cover transition duration-500 group-hover:scale-110"
                            />
                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 transition group-hover:opacity-90"></div>

                            {/* Content */}
                            <div className="absolute bottom-0 left-0 p-6 w-full">
                                <span className="inline-block px-3 py-1 mb-3 text-xs font-bold text-white bg-[#0057B7] rounded-full">
                                    {dest.tag}
                                </span>
                                <h3 className="text-2xl font-bold text-white mb-1">{dest.name}</h3>
                                <p className="text-slate-300 font-medium">{dest.price}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-8 text-center md:hidden">
                    <button className="text-[#0057B7] font-bold">View All Destinations →</button>
                </div>
            </div>
        </section>
    );
}
