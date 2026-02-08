"use client";

import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronUp, faChevronDown } from "@fortawesome/free-solid-svg-icons";

function SidebarSection({ title, children, defaultOpen = true }) {
    const [isOpen, setIsOpen] = useState(defaultOpen);

    return (
        <div className="rounded-2xl bg-white p-6 shadow-sm mb-4 last:mb-0 border border-gray-100">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex w-full items-center justify-between text-left"
            >
                <span className="text-base font-bold text-slate-900">{title}</span>
                <FontAwesomeIcon
                    icon={isOpen ? faChevronUp : faChevronDown}
                    className="h-3 w-3 text-slate-400"
                />
            </button>
            {isOpen && <div className="mt-4 space-y-3">{children}</div>}
        </div>
    );
}

function RadioOption({ name, label }) {
    return (
        <label className="group flex cursor-pointer items-center justify-between">
            <span className="text-sm text-slate-600 transition group-hover:text-slate-900">{label}</span>
            <div className="relative flex items-center">
                <input
                    type="radio"
                    name={name}
                    className="peer h-5 w-5 cursor-pointer appearance-none rounded-full border border-gray-300 bg-white checked:border-[#0057B7] checked:bg-[#0057B7] hover:border-[#0057B7]"
                />
                <div className="pointer-events-none absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white opacity-0 peer-checked:opacity-100"></div>
            </div>
        </label>
    );
}

export default function LanguageInstitutesSidebar() {
    return (
        <aside className="flex flex-col gap-4">
            <SidebarSection title="Accommodation">
                <RadioOption name="accommodation" label="With Accommodation" />
                <RadioOption name="accommodation" label="Without Accommodation" />
            </SidebarSection>

            <SidebarSection title="Airport Pickup">
                <RadioOption name="pickup" label="With Pickup" />
                <RadioOption name="pickup" label="Without Pickup" />
            </SidebarSection>

            <SidebarSection title="Insurance">
                <RadioOption name="insurance" label="With Insurance" />
                <RadioOption name="insurance" label="Without Insurance" />
            </SidebarSection>
        </aside>
    );
}
