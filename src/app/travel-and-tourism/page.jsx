import TravelHero from "@/app/components/TravelHero";
import TravelCTACard from "@/app/components/TravelCTACard";
import TravelServices from "@/app/components/TravelServices";
import TravelDestinations from "@/app/components/TravelDestinations";
import TravelFeatures from "@/app/components/TravelFeatures";
import TravelInquiryForm from "@/app/components/TravelInquiryForm";

export default function TravelAndTourismPage() {
    return (
        <main dir="ltr" className="min-h-screen bg-white">
            <TravelHero />
            <TravelCTACard />
            <TravelFeatures />
            <TravelDestinations />
            <TravelServices />

            {/* Inquiry Section (with anchor for scrolling) */}
            <div className="bg-[#F0F7FC]">
                <TravelInquiryForm />
            </div>
        </main>
    );
}
