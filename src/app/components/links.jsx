// components/LanguageDestinations.jsx
"use client";

// ---- 32 static links ----
const DESTINATIONS = [
  // Asia
  "Language institutes in China",
  "Language institutes in Japan",
  "Language institutes in South Korea",
  "Language institutes in Malaysia",
  "Language institutes in Singapore",
  "Language institutes in Thailand",
  "Language institutes in India",
  "Language institutes in Indonesia",
  "Language institutes in the Philippines",
  "Language institutes in Vietnam",

  // Europe
  "Language institutes in the UK",
  "Cheapest language institutes in the UK",
  "Language institutes in Ireland",
  "Language institutes in Germany",
  "Language institutes in France",
  "Language institutes in Italy",
  "Language institutes in Spain",
  "Language institutes in Malta",
  "Language institutes in the Netherlands",
  "Language institutes in Switzerland",
  "Language institutes in Cyprus",
  "Language institutes in Turkey",

  // Americas
  "Language institutes in the USA",
  "Language institutes in Canada",
  "Language institutes in Mexico",
  "Language institutes in Brazil",
  "Language institutes in Argentina",

  // Oceania + ME & Africa
  "Language institutes in Australia",
  "Language institutes in New Zealand",
  "Language institutes in Fiji",
  "Language institutes in the UAE",
  "Language institutes in South Africa",
];

// Desktop → 4 columns
function splitIntoColumns(items, cols) {
  const out = Array.from({ length: cols }, () => []);
  items.forEach((item, i) => out[i % cols].push(item));
  return out;
}

const DESKTOP_COLS = splitIntoColumns(DESTINATIONS, 4);

// Mobile → Only first 16 items (8 per column × 2 columns)
const MOBILE_ITEMS = DESTINATIONS.slice(0, 16);
const MOBILE_COLS = splitIntoColumns(MOBILE_ITEMS, 2);

export default function LanguageDestinations() {
  return (
    <section className="bg-[#F3F7FF] py-12 md:py-20">
      <div className="px-4 md:px-10 xl:px-30 2xl:px-50">

        {/* ---------- DESKTOP ---------- */}
        <div className="hidden md:block">
          <h2 className="mb-10 md:mb-20 text-center text-3xl md:text-4xl font-extrabold text-slate-900">
            Best destinations to study languages
          </h2>

          <div className="grid grid-cols-4 gap-x-16  text-sm text-slate-800">
            {DESKTOP_COLS.map((col, colIdx) => (
              <div key={colIdx} className="space-y-2">
                {col.map((label, idx) => (
                  <a
                    key={idx}
                    href="#"
                    className="block transition-colors hover:text-blue-600"
                  >
                    {label}
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* ---------- MOBILE ---------- */}
        <div className="md:hidden">
          <div className="rounded-2xl  px-4 py-5">

            <h3 className="mb-10 text-center text-xl font-extrabold text-slate-900">
              Best destinations to study languages
            </h3>

            <div className="grid grid-cols-2 gap-x-2 gap-y-2 text-xs text-slate-800">
              {MOBILE_COLS.map((col, colIndex) => (
                <div key={colIndex} className="space-y-2">
                  {col.map((label, idx) => (
                    <a
                      key={idx}
                      href="#"
                      className="block leading-snug transition-colors hover:text-blue-600"
                    >
                      {label}
                    </a>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
