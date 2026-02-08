"use client";

import { useState, useRef, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown, faChevronLeft, faChevronRight, faCalendarAlt } from "@fortawesome/free-solid-svg-icons";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];

export default function HeroDatePicker({ label, placeholder }) {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedDate, setSelectedDate] = useState(null);
    const [currentMonth, setCurrentMonth] = useState(new Date());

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

    const getDaysInMonth = (date) => {
        return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
    };

    const getFirstDayOfMonth = (date) => {
        return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
    };

    const generateDays = () => {
        const daysInMonth = getDaysInMonth(currentMonth);
        const firstDay = getFirstDayOfMonth(currentMonth);
        const days = [];

        // Empty slots for previous month
        for (let i = 0; i < firstDay; i++) {
            days.push(<div key={`empty-${i}`} className="h-10 w-10"></div>);
        }

        // Days of current month
        for (let i = 1; i <= daysInMonth; i++) {
            const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), i);
            const isSelected = selectedDate && date.toDateString() === selectedDate.toDateString();
            const isToday = new Date().toDateString() === date.toDateString();

            days.push(
                <button
                    key={i}
                    type="button"
                    className={`h-10 w-10 rounded-full text-sm font-semibold transition flex items-center justify-center
                    ${isSelected ? 'bg-[#0057B7] text-white shadow-md' : 'text-slate-700 hover:bg-slate-100'}
                    ${isToday && !isSelected ? 'text-[#0057B7] ring-1 ring-[#0057B7]' : ''}
                `}
                    onClick={() => {
                        setSelectedDate(date);
                        setIsOpen(false);
                    }}
                >
                    {i}
                </button>
            );
        }
        return days;
    };

    const nextMonth = () => {
        setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
    };

    const prevMonth = () => {
        setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
    };

    const formatDate = (date) => {
        if (!date) return "";
        return date.toLocaleDateString("en-US", { year: 'numeric', month: 'long', day: 'numeric' });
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
                        <div className="flex items-center gap-2 mt-0.5">
                            {!selectedDate && <FontAwesomeIcon icon={faCalendarAlt} className="text-slate-400 text-sm" />}
                            <p className="text-md text-slate-500 truncate">
                                {formatDate(selectedDate) || placeholder}
                            </p>
                        </div>
                    </div>
                    <FontAwesomeIcon icon={faChevronDown} className={`text-slate-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                </div>
            </div>

            {/* Calendar Dropdown */}
            {isOpen && (
                <div className="absolute left-0 top-full z-[100] mt-2 w-full min-w-[320px] origin-top-left rounded-2xl bg-white p-5 shadow-2xl ring-1 ring-black/5 animate-in fade-in zoom-in-95 duration-200">

                    {/* Header */}
                    <div className="flex items-center justify-between mb-4">
                        <button type="button" onClick={prevMonth} className="p-2 hover:bg-slate-100 rounded-full text-slate-600 transition">
                            <FontAwesomeIcon icon={faChevronLeft} />
                        </button>
                        <h3 className="text-lg font-bold text-slate-900">
                            {MONTHS[currentMonth.getMonth()]} {currentMonth.getFullYear()}
                        </h3>
                        <button type="button" onClick={nextMonth} className="p-2 hover:bg-slate-100 rounded-full text-slate-600 transition">
                            <FontAwesomeIcon icon={faChevronRight} />
                        </button>
                    </div>

                    {/* Days Header */}
                    <div className="grid grid-cols-7 mb-2 text-center">
                        {DAYS.map(day => (
                            <div key={day} className="text-xs font-bold text-slate-400 uppercase tracking-wider h-8 flex items-center justify-center">
                                {day}
                            </div>
                        ))}
                    </div>

                    {/* Days Grid */}
                    <div className="grid grid-cols-7 gap-1 place-items-center">
                        {generateDays()}
                    </div>

                </div>
            )}

        </div>
    );
}
