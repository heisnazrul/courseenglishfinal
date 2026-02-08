"use client";

import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart, faArrowRight, faTrash } from "@fortawesome/free-solid-svg-icons";

// Mock data (for visual demonstration)
const wishlistItems = [
    {
        id: 1,
        name: "CES School - London",
        location: "United Kingdom, London",
        image: "https://images.pexels.com/photos/460672/pexels-photo-460672.jpeg?auto=compress&cs=tinysrgb&w=800",
        price: "£250",
        type: "Institute"
    },
    {
        id: 3,
        title: "California Surf & Study",
        location: "Santa Monica, USA",
        image: "https://images.pexels.com/photos/2224424/pexels-photo-2224424.jpeg?auto=compress&cs=tinysrgb&w=800",
        price: "$2200",
        type: "Summer Camp"
    }
];

export default function WishlistPage() {
    return (
        <main className="min-h-screen bg-slate-50 py-20">
            <div className="container mx-auto px-4 max-w-5xl">

                {/* Header */}
                <div className="mb-10 text-center">
                    <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-red-500 mb-4">
                        <FontAwesomeIcon icon={faHeart} className="h-7 w-7" />
                    </div>
                    <h1 className="text-4xl font-black text-slate-900">Your Wishlist</h1>
                    <p className="mt-2 text-slate-500">View and manage your saved courses and institutes.</p>
                </div>

                {/* Wishlist Grid */}
                <div className="grid gap-6">
                    {wishlistItems.map((item) => (
                        <div key={item.id} className="group relative flex flex-col md:flex-row items-center gap-6 overflow-hidden rounded-2xl bg-white p-4 shadow-sm transition hover:shadow-md border border-gray-100">

                            {/* Image */}
                            <div className="relative h-48 w-full md:w-64 shrink-0 overflow-hidden rounded-xl">
                                <Image
                                    src={item.image}
                                    alt={item.name || item.title}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                <div className="absolute top-3 left-3 rounded-md bg-white/90 backdrop-blur px-2 py-1 text-xs font-bold text-slate-700 shadow-sm">
                                    {item.type}
                                </div>
                            </div>

                            {/* Content */}
                            <div className="flex flex-1 flex-col items-start gap-2 w-full">
                                <h3 className="text-xl font-bold text-slate-900">
                                    {item.name || item.title}
                                </h3>
                                <p className="text-sm font-medium text-slate-500">
                                    {item.location}
                                </p>
                                <div className="mt-auto pt-2">
                                    <span className="text-lg font-black text-[#003B5C]">{item.price}</span>
                                    {item.type === "Institute" && <span className="text-xs text-slate-400 font-medium"> / week</span>}
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex w-full md:w-auto items-center justify-between md:flex-col md:items-end gap-3 border-t md:border-t-0 md:border-l border-gray-100 pt-4 md:pt-0 md:pl-6">
                                <button className="text-slate-400 hover:text-red-500 transition" aria-label="Remove">
                                    <FontAwesomeIcon icon={faTrash} />
                                </button>
                                <Link
                                    href={`/language-institutes/${item.id}`} // Mock link
                                    className="inline-flex items-center gap-2 rounded-lg bg-[#003B5C] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#002a42]"
                                >
                                    View Details
                                </Link>
                            </div>

                        </div>
                    ))}
                </div>

                {/* Empty State visual (commented out but ready) */}
                {/* 
        <div className="text-center py-20">
            <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-slate-100 text-slate-300 mb-6">
                <FontAwesomeIcon icon={faHeart} className="h-8 w-8" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900">Your wishlist is empty</h2>
            <p className="mt-2 text-slate-500 mb-8">Start exploring to find your perfect course.</p>
            <Link href="/" className="inline-flex items-center gap-2 rounded-xl bg-[#003B5C] px-8 py-3 text-white font-bold hover:bg-[#002a42]">
                Explore Courses
            </Link>
        </div> 
        */}

            </div>
        </main>
    );
}
