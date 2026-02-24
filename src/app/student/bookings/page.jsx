"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { buildApiUrl, formatCurrency, getImageUrl } from "@/lib/courseenglishApi";
import { useCourseEnglishSettings } from "@/lib/courseenglishSettings";

export default function StudentBookingsPage() {
  const { isArabic } = useCourseEnglishSettings();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const t = useMemo(
    () =>
      isArabic
        ? {
            title: "حجوزاتي",
            subtitle: "جميع طلباتك في مكان واحد لسهولة المتابعة.",
            bookingNo: "رقم الحجز",
            startDate: "تاريخ البدء",
            total: "المبلغ الإجمالي",
            weeks: "عدد الأسابيع",
            courseName: "اسم الدورة",
            empty: "لا توجد حجوزات حالياً",
            emptySub: "ابدأ بالحجز من صفحة المعاهد.",
            explore: "تصفح المعاهد",
          }
        : {
            title: "My Bookings",
            subtitle: "All your requests in one place.",
            bookingNo: "Booking #",
            startDate: "Start Date",
            total: "Total",
            weeks: "Weeks",
            courseName: "Course",
            empty: "No bookings yet",
            emptySub: "Start by booking from institutes page.",
            explore: "Explore",
          },
    [isArabic]
  );

  useEffect(() => {
    let ignore = false;

    async function load() {
      const token = localStorage.getItem("auth_token");
      const tokenType = localStorage.getItem("auth_token_type") || "Bearer";
      if (!token) {
        if (!ignore) setLoading(false);
        return;
      }

      try {
        const res = await fetch(buildApiUrl("/courseenglish/student-bookings"), {
          headers: {
            Accept: "application/json",
            Authorization: `${tokenType} ${token}`,
          },
          cache: "no-store",
        });
        const json = await res.json();
        if (!res.ok || !json?.success) throw new Error("Failed");
        if (!ignore) setBookings(Array.isArray(json?.data) ? json.data : []);
      } catch {
        if (!ignore) setBookings([]);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    load();
    return () => {
      ignore = true;
    };
  }, []);

  if (loading) {
    return <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center text-slate-500">...</div>;
  }

  return (
    <div className="space-y-6">
      <section className="">
        <h1 className="text-2xl font-black leading-[1.1] text-[#102233] md:text-4xl">{t.title}</h1>
        <p className="mt-3 text-[15px] text-slate-500 md:text-lg">{t.subtitle}</p>
      </section>

      {bookings.length === 0 ? (
        <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center">
          <h3 className="text-[30px] font-black text-[#102233]">{t.empty}</h3>
          <p className="mt-2 text-[18px] text-slate-500">{t.emptySub}</p>
          <Link href="/language-institutes" className="mt-5 inline-block rounded-2xl bg-[#1277BE] px-8 py-4 text-[18px] font-bold text-white">
            {t.explore}
          </Link>
        </div>
      ) : (
        <div className="space-y-5">
          {bookings.map((item) => (
            <article key={item.id} className="rounded-3xl border border-slate-300 bg-white px-5 py-4">
              <div className="mb-3 flex flex-wrap items-center gap-4 md gap-20  text-[13px] font-bold text-[#102233] md:text-[16px]">
                <p>
                  {t.bookingNo} : <span className="font-black">#{item?.booking_id || item?.id}</span>
                </p>
                <p>
                  {t.startDate} : {formatDate(item?.start_date)}
                </p>
              </div>

              <div className="flex items-center justify-between gap-5 border-t border-slate-200 pt-4 md:gap-10">


              <div className="flex justify-center gap-4 md:gap-20 space-y-3">
                <div className="flex items-center gap-4">
                  <img
                  src={pickBookingImage(item)}
                  alt={item?.course_name || "booking"}
                  className="mx-auto h-[72px] w-full max-w-[110px] rounded-xl object-cover"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = "/assets/hero.png";
                  }}
                />
                  <div>
                    <h3 className="text-md font-black leading-tight text-[#102233] md:text-xl">
                    {item?.school_name || "-"}
                  </h3>
                  <p className="mt-1 text-[14px] text-slate-500 md:text-[16px]">
                    {t.courseName} : {item?.course_name || "-"}
                  </p>
                  <p className="text-[14px] text-slate-500 md:text-[16px]">
                    {t.weeks} : {item?.weeks || "-"}
                  </p>
                  </div>
                </div>
                <div className="my-4">
                    <p className="text-[13px] text-slate-500">{t.total}</p>
                    <p className="text-md font-black leading-none text-[#102233] md:text-xl">
                      {formatCurrency(item?.final_price || item?.total || 0, item?.currency || "SAR")}
                    </p>
                </div>
              </div>

                
                <div>
                  <button
                  type="button"
                  className="mx-auto grid h-9 w-9 place-items-center rounded-full border border-slate-300 text-slate-800"
                >
                  <i className={`fa-solid fa-chevron-${isArabic ? "left" : "right"} text-sm`} />
                </button>
                </div>
              </div>

              
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

function normalizeImageUrl(value) {
  if (!value || typeof value !== "string") return "";
  const raw = value.trim();
  if (!raw) return "";
  if (/\/storage\/[a-z]$/i.test(raw)) return "";
  if (raw.startsWith("http://") || raw.startsWith("https://")) return raw;
  if (raw.startsWith("data:")) return raw;
  if (raw.startsWith("/")) return getImageUrl(raw) || "";
  if (raw.startsWith("storage/")) return getImageUrl(`/${raw}`) || "";
  if (raw.startsWith("assets/")) return `/${raw}`;
  return getImageUrl(`/storage/${raw}`) || "";
}

function pickBookingImage(item) {
  const candidates = [
    item?.course_image,
    item?.school_image,
    item?.school_logo,
    item?.branch_image,
    item?.image,
    item?.thumbnail,
    item?.logo,
    item?.gallery_image,
    item?.gallery_url,
    item?.course?.image,
    item?.course?.thumbnail,
    item?.course?.logo,
  ];
  for (const src of candidates) {
    const url = normalizeImageUrl(src);
    if (url) return url;
  }
  return "/assets/hero.png";
}

function formatDate(v) {
  if (!v) return "-";
  const d = new Date(v);
  if (Number.isNaN(d.getTime())) return v;
  return d.toLocaleDateString("en-CA").replace(/-/g, "-");
}
