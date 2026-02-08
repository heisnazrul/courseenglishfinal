import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTag, faArrowRight } from "@fortawesome/free-solid-svg-icons";

// Import Components
import SectionWithFilter from "@/app/components/SectionWithFilter";
import InstituteCard from "@/app/components/InstituteCard";
import SummerCampCard from "@/app/components/SummerCampCard";
import OnlineCourseCard from "@/app/components/OnlineCourseCard";
import ProfessionalCourseCard from "@/app/components/ProfessionalCourseCard";

// Import Mock Data
import institutes from "@/data/mocks/institutes.json";
import summerCamps from "@/data/mocks/summerCamps.json";
import onlineCourses from "@/data/mocks/onlineCourses.json";
import professionalCourses from "@/data/mocks/professionalCourses.json";

export const metadata = {
  title: "Special Offers | Pioneers Admissions",
  description: "Browse our exclusive offers on language courses, summer camps, online courses, and professional training.",
};

export default function OffersPage() {
  return (
    <main dir="ltr" className="min-h-screen bg-[#F0F7FC] py-20">

      {/* Page Header */}
      <section className="container mx-auto px-4 mb-20 text-center">
        <span className="inline-block rounded-full bg-red-100 px-4 py-1.5 text-sm font-bold text-red-600 border border-red-200 mb-4">
          <FontAwesomeIcon icon={faTag} className="mr-2" />
          Limited Time Offers
        </span>
        <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-6">Exclusive Education Deals</h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Explore our handpicked selection of specialized courses, camps, and training programs at unbeatable prices.
        </p>
      </section>

      <div className="container mx-auto px-4 space-y-24">

        {/* 1. Language Courses */}
        <SectionWithFilter
          title="Language Courses"
          subtitle="Top-rated institutes with exclusive discounts."
          link="/language-institutes"
          data={institutes}
          CardComponent={InstituteCard}
          dataKey="institute"
        />

        {/* 2. Summer Camps */}
        <SectionWithFilter
          title="Summer Programs"
          subtitle="Unforgettable summer experiences for teens."
          link="/summer-programs"
          data={summerCamps}
          CardComponent={SummerCampCard}
          dataKey="program"
        />

        {/* 3. Online Courses */}
        <SectionWithFilter
          title="Online Courses"
          subtitle="Learn from anywhere with flexible schedules."
          link="/online-courses"
          data={onlineCourses}
          CardComponent={OnlineCourseCard}
          dataKey="course"
        />

        {/* 4. Professional Courses */}
        <SectionWithFilter
          title="Professional Training"
          subtitle="Boost your career with certified courses."
          link="/training-and-professional-courses"
          data={professionalCourses}
          CardComponent={ProfessionalCourseCard}
          dataKey="course"
        />

      </div>
    </main>
  );
}
