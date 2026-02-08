"use client";

import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faExchangeAlt, faCheck, faTimes, faStar } from "@fortawesome/free-solid-svg-icons";

// Mock Compare Data
const compareItems = [
    {
        id: 1,
        name: "CES School",
        location: "London, UK",
        image: "https://images.pexels.com/photos/460672/pexels-photo-460672.jpeg?auto=compress&cs=tinysrgb&w=800",
        rating: 4.5,
        price: "£250/week",
        features: {
            "Course Level": "All Levels",
            "Class Size": "Max 12",
            "Accommodation": true,
            "Airport Transfer": true,
            "Activity Program": true
        }
    },
    {
        id: 2,
        name: "EC English",
        location: "New York, USA",
        image: "https://images.pexels.com/photos/313782/pexels-photo-313782.jpeg?auto=compress&cs=tinysrgb&w=800",
        rating: 4.8,
        price: "$400/week",
        features: {
            "Course Level": "All Levels",
            "Class Size": "Max 15",
            "Accommodation": true,
            "Airport Transfer": true,
            "Activity Program": true
        }
    },
    {
        id: 4,
        name: "Kaplan International",
        location: "Dublin, Ireland",
        image: "https://images.pexels.com/photos/1758531/pexels-photo-1758531.jpeg?auto=compress&cs=tinysrgb&w=800",
        rating: 4.7,
        price: "€300/week",
        features: {
            "Course Level": "Intermediate+",
            "Class Size": "Max 14",
            "Accommodation": true,
            "Airport Transfer": false,
            "Activity Program": true
        }
    }
];

export default function ComparePage() {
    return (
        <main className="min-h-screen bg-slate-50 py-20">
            <div className="container mx-auto px-4">

                {/* Header */}
                <div className="mb-10 text-center">
                    <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-[#0057B7] mb-4">
                        <FontAwesomeIcon icon={faExchangeAlt} className="h-7 w-7" />
                    </div>
                    <h1 className="text-4xl font-black text-slate-900">Compare Institutes</h1>
                    <p className="mt-2 text-slate-500">Compare features, prices, and ratings side by side.</p>
                </div>

                {/* Comparison Table (Responsive Scroll) */}
                <div className="relative w-full overflow-x-auto rounded-3xl border border-gray-200 bg-white shadow-sm">
                    <table className="w-full min-w-[800px] text-left">
                        <thead>
                            <tr>
                                <th className="p-6 w-[200px] bg-slate-50 border-b border-r border-gray-100">
                                    <span className="text-sm font-bold text-slate-400 uppercase tracking-wider">Criteria</span>
                                </th>
                                {compareItems.map((item) => (
                                    <th key={item.id} className="p-6 min-w-[250px] border-b border-gray-100 align-top">
                                        <div className="space-y-4">
                                            <div className="relative h-40 w-full overflow-hidden rounded-xl bg-gray-100">
                                                <Image
                                                    src={item.image}
                                                    alt={item.name}
                                                    fill
                                                    className="object-cover"
                                                />
                                            </div>
                                            <div>
                                                <div className="flex items-center gap-1 text-[#F59E0B] text-xs mb-1">
                                                    <FontAwesomeIcon icon={faStar} />
                                                    <span className="font-bold text-slate-900">{item.rating}</span>
                                                </div>
                                                <h3 className="text-lg font-black text-slate-900">{item.name}</h3>
                                                <p className="text-sm text-slate-500">{item.location}</p>
                                            </div>
                                        </div>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {/* Price Row */}
                            <tr>
                                <td className="p-6 font-bold text-slate-900 bg-slate-50 border-r border-gray-100">Price</td>
                                {compareItems.map((item) => (
                                    <td key={item.id} className="p-6 text-lg font-black text-[#003B5C]">
                                        {item.price}
                                    </td>
                                ))}
                            </tr>

                            {/* Dynamic Feature Rows */}
                            {Object.keys(compareItems[0].features).map((feature, idx) => (
                                <tr key={idx}>
                                    <td className="p-6 font-medium text-slate-600 bg-slate-50 border-r border-gray-100">
                                        {feature}
                                    </td>
                                    {compareItems.map((item) => (
                                        <td key={item.id} className="p-6 text-slate-900">
                                            {typeof item.features[feature] === 'boolean' ? (
                                                item.features[feature] ? (
                                                    <div className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-green-100 text-green-600">
                                                        <FontAwesomeIcon icon={faCheck} className="h-4 w-4" />
                                                    </div>
                                                ) : (
                                                    <div className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-red-100 text-red-500">
                                                        <FontAwesomeIcon icon={faTimes} className="h-4 w-4" />
                                                    </div>
                                                )
                                            ) : (
                                                <span className="font-semibold">{item.features[feature]}</span>
                                            )}
                                        </td>
                                    ))}
                                </tr>
                            ))}

                            {/* Action Row */}
                            <tr>
                                <td className="p-6 bg-slate-50 border-r border-gray-100"></td>
                                {compareItems.map((item) => (
                                    <td key={item.id} className="p-6">
                                        <Link
                                            href={`/language-institutes/${item.id}`} // Mock link
                                            className="block w-full rounded-xl bg-[#003B5C] py-3 text-center text-sm font-bold text-white transition hover:bg-[#002a42]"
                                        >
                                            View Institute
                                        </Link>
                                    </td>
                                ))}
                            </tr>
                        </tbody>
                    </table>
                </div>

            </div>
        </main>
    );
}
