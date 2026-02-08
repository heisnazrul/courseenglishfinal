"use client";

import { useState, useRef, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown, faCheck } from "@fortawesome/free-solid-svg-icons";

export default function HeroDropdown({ label, placeholder, options, onSelect, initialValue = "" }) {
    const [isOpen, setIsOpen] = useState(false);
    const [selected, setSelected] = useState(initialValue);
    const dropdownRef = useRef(null);

    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleSelect = (option) => {
        setSelected(option);
        setIsOpen(false);
        if (onSelect) onSelect(option);
    };

    return (
        <div className="relative w-full" ref={dropdownRef}>
            {/* Trigger */}
            <div
                className={`cursor-pointer rounded-xl border ${isOpen ? 'border-blue-300 ring-2 ring-blue-100' : 'border-[#E1E8F0]'} bg-white px-6 py-4 transition hover:border-blue-300`}
                onClick={() => setIsOpen(!isOpen)}
            >
                <div className="flex justify-between items-center">
                    <div>
                        <p className="text-lg font-semibold text-slate-700">{label}</p>
                        <p className="mt-0.5 text-md text-slate-500 truncate">
                            {selected || placeholder}
                        </p>
                    </div>
                    <FontAwesomeIcon icon={faChevronDown} className={`text-slate-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                </div>
            </div>

            {/* Dropdown Menu */}
            {isOpen && (
                <div className="absolute left-0 top-full z-[100] mt-2 w-full origin-top-left overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-black/5 animate-in fade-in zoom-in-95 duration-200">
                    <div className="max-h-60 overflow-y-auto p-2 scrollbar-thin scrollbar-thumb-gray-200">
                        {options.map((option, idx) => (
                            <button
                                key={idx}
                                className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left hover:bg-blue-50 transition ${selected === option ? 'bg-blue-50 text-[#0057B7] font-bold' : 'text-slate-700'}`}
                                onClick={() => handleSelect(option)}
                            >
                                <span>{option}</span>
                                {selected === option && <FontAwesomeIcon icon={faCheck} />}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
