"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faSearch } from "@fortawesome/free-solid-svg-icons";
import searchData from "@/data/mocks/hero-search.json";

export default function HeroSearch({ placeholder = "Enter your preferred destination", subPlaceholder = "Enter country, city, or institute" }) {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const dropdownRef = useRef(null);

    // Close dropdown on outside click
    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Filter logic (simple substring match)
    const filterItems = (items) => {
        if (!searchTerm) return items;
        const lowerTerm = searchTerm.toLowerCase();
        return items.filter(item =>
            item.name.toLowerCase().includes(lowerTerm) ||
            (item.arabicName && item.arabicName.includes(searchTerm))
        );
    };

    const filteredInstitutes = filterItems(searchData.institutes);
    const filteredCountries = filterItems(searchData.countries);
    const filteredCities = filterItems(searchData.cities);

    return (
        <div className="relative w-full" ref={dropdownRef}>
            {/* Input Field */}
            <div
                className="cursor-text rounded-xl border border-[#E1E8F0] bg-white px-6 py-4 shadow-sm transition hover:border-blue-300 focus-within:ring-2 focus-within:ring-blue-100"
                onClick={() => setIsOpen(true)}
            >
                <div className="flex items-center gap-3">
                    <FontAwesomeIcon icon={faSearch} className="text-slate-400 h-5 w-5" />
                    <div className="flex-1">
                        <input
                            type="text"
                            className="w-full border-none p-0 text-lg font-bold text-slate-800 focus:ring-0 placeholder:text-slate-400 outline-none"
                            placeholder={placeholder}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            onFocus={() => setIsOpen(true)}
                        />
                        <p className="mt-0.5 text-sm text-slate-500">{subPlaceholder}</p>
                    </div>
                </div>
            </div>

            {/* Dropdown Menu */}
            {isOpen && (
                <div className="absolute left-0 top-full z-[100] mt-2 w-full origin-top-left overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-black/5 animate-in fade-in zoom-in-95 duration-200">
                    <div className="max-h-[60vh] overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-gray-200">

                        {/* 1. Popular Institutes */}
                        {filteredInstitutes.length > 0 && (
                            <section className="mb-8">
                                <div className="mb-4 flex items-center justify-between">
                                    <h3 className="text-lg font-bold text-slate-900">Popular Institutes</h3>
                                    <Link href="/language-institutes" className="text-sm font-bold text-[#0057B7] hover:underline flex items-center gap-1">
                                        View All <FontAwesomeIcon icon={faArrowLeft} className="rotate-180" />
                                    </Link>
                                </div>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                    {filteredInstitutes.slice(0, 4).map((institute) => (
                                        <Link
                                            key={institute.id}
                                            href={`/language-institutes/${institute.id}`}
                                            className="flex flex-col items-center justify-center rounded-xl border border-gray-100 p-4 hover:border-blue-200 hover:bg-blue-50 transition text-center group"
                                        >
                                            <div className="relative h-10 w-full mb-3 grayscale group-hover:grayscale-0 transition opacity-80 group-hover:opacity-100">
                                                {/* Using text fallback since logos are mock paths */}
                                                <span className="text-xs font-bold text-slate-400 group-hover:text-[#0057B7]">{institute.name}</span>
                                            </div>
                                            <span className="text-sm font-bold text-slate-700 group-hover:text-[#0057B7] line-clamp-2">
                                                {institute.name}
                                            </span>
                                        </Link>
                                    ))}
                                    <Link
                                        href="/language-institutes"
                                        className="flex flex-col items-center justify-center rounded-xl bg-slate-50 p-4 hover:bg-slate-100 transition text-center"
                                    >
                                        <span className="mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-[#0057B7] text-white">
                                            <FontAwesomeIcon icon={faArrowLeft} className="rotate-180" />
                                        </span>
                                        <span className="text-sm font-bold text-slate-700">Other Institutes</span>
                                    </Link>
                                </div>
                            </section>
                        )}

                        {/* 2. Popular Countries */}
                        {filteredCountries.length > 0 && (
                            <section className="mb-8">
                                <h3 className="mb-4 text-lg font-bold text-slate-900">Popular Countries</h3>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                    {filteredCountries.slice(0, 4).map((country) => (
                                        <button
                                            key={country.id}
                                            className="flex flex-col items-center justify-center rounded-xl border border-gray-100 p-4 hover:border-blue-200 hover:bg-blue-50 transition text-center"
                                            onClick={() => {
                                                setSearchTerm(country.name);
                                                setIsOpen(false);
                                            }}
                                        >
                                            <span className="text-3xl mb-2">{country.flag}</span>
                                            <span className="text-sm font-bold text-slate-700">{country.name}</span>
                                        </button>
                                    ))}
                                    <button className="flex flex-col items-center justify-center rounded-xl bg-slate-50 p-4 hover:bg-slate-100 transition text-center">
                                        <span className="mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-[#0057B7] text-white">
                                            <FontAwesomeIcon icon={faArrowLeft} className="rotate-180" />
                                        </span>
                                        <span className="text-sm font-bold text-slate-700">Other Countries</span>
                                    </button>
                                </div>
                            </section>
                        )}

                        {/* 3. Popular Cities */}
                        {filteredCities.length > 0 && (
                            <section>
                                <h3 className="mb-4 text-lg font-bold text-slate-900">Popular Cities</h3>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                    {filteredCities.slice(0, 4).map((city) => (
                                        <button
                                            key={city.id}
                                            className="flex flex-col items-center justify-center rounded-xl border border-gray-100 p-4 hover:border-blue-200 hover:bg-blue-50 transition text-center"
                                            onClick={() => {
                                                setSearchTerm(city.name);
                                                setIsOpen(false);
                                            }}
                                        >
                                            <span className="text-sm font-bold text-slate-800">{city.name}</span>
                                            <span className="text-xs text-slate-500">{city.country}</span>
                                        </button>
                                    ))}
                                    <button className="flex flex-col items-center justify-center rounded-xl bg-slate-50 p-4 hover:bg-slate-100 transition text-center">
                                        <span className="mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-[#0057B7] text-white">
                                            <FontAwesomeIcon icon={faArrowLeft} className="rotate-180" />
                                        </span>
                                        <span className="text-sm font-bold text-slate-700">Other Cities</span>
                                    </button>
                                </div>
                            </section>
                        )}

                        {filteredInstitutes.length === 0 && filteredCountries.length === 0 && filteredCities.length === 0 && (
                            <div className="text-center py-8 text-slate-500">
                                No results found for "{searchTerm}"
                            </div>
                        )}

                    </div>
                </div>
            )}
        </div>
    );
}
