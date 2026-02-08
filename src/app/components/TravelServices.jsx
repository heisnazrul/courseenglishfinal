"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlaneDeparture, faHotel, faPassport, faMapMarkedAlt, faUmbrellaBeach, faShip } from "@fortawesome/free-solid-svg-icons";

const services = [
    {
        icon: faPlaneDeparture,
        title: "Flight Bookings",
        description: "Best deals on domestic and international flights. We ensure a smooth journey from takeoff to landing."
    },
    {
        icon: faHotel,
        title: "Hotel Reservations",
        description: "From luxury resorts to budget-friendly stays, find the perfect accommodation for your trip."
    },
    {
        icon: faPassport,
        title: "Visa Assistance",
        description: "Expert guidance for tourist, student, and business visas. We handle the paperwork, you pack the bags."
    },
    {
        icon: faMapMarkedAlt,
        title: "Tour Packages",
        description: "Curated holiday packages for families, couples, and solo travelers to the world's best destinations."
    },
    {
        icon: faUmbrellaBeach,
        title: "Beach Holidays",
        description: "Relax on the most pristine beaches with our exclusive island getaway packages."
    },
    {
        icon: faShip,
        title: "Cruises",
        description: "Set sail on a luxury cruise and explore multiple destinations with premium onboard amenities."
    }
];

export default function TravelServices() {
    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <span className="text-[#0057B7] font-bold tracking-wider uppercase text-sm">Our Services</span>
                    <h2 className="mt-2 text-3xl font-black text-slate-900 md:text-4xl">Everything You Need for a Perfect Trip</h2>
                    <p className="mt-4 text-slate-500 max-w-2xl mx-auto">
                        We offer a comprehensive range of travel services to ensure your experience is seamless, memorable, and hassle-free.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, idx) => (
                        <div key={idx} className="group p-8 rounded-3xl bg-slate-50 border border-slate-100 transition duration-300 hover:bg-white hover:shadow-xl hover:-translate-y-1">
                            <div className="w-14 h-14 rounded-2xl bg-[#E0EFF8] text-[#0057B7] flex items-center justify-center mb-6 transition group-hover:bg-[#0057B7] group-hover:text-white">
                                <FontAwesomeIcon icon={service.icon} className="h-6 w-6" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                            <p className="text-slate-600 leading-relaxed">{service.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
