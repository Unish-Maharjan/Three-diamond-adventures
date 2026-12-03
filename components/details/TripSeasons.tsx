import { CloudRain, Flower2, Snowflake, Sun } from "lucide-react";
import { SEASONS_INFO } from "./everestData";

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const SEASON_MONTHS: Record<string, string[]> = {
  Spring: ["Mar", "Apr", "May"],
  Autumn: ["Sep", "Oct", "Nov"],
  Winter: ["Dec", "Jan", "Feb"],
  Monsoon: ["Jun", "Jul", "Aug"],
};

export default function TripSeasons() {
  return (
    <section id="seasons" className="scroll-mt-24">
      <h2 className="mb-8 font-oswald text-3xl font-bold tracking-tight text-primary sm:text-4xl">
        Best Time to Go
      </h2>

      <div className="grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-1 md:gap-y-12">
        {SEASONS_INFO.map((item) => {
          const SeasonIcon =
            item.season === "Winter"
              ? Snowflake
              : item.season === "Monsoon"
                ? CloudRain
                : item.season === "Spring"
                  ? Flower2
                  : Sun;
          const activeMonths = SEASON_MONTHS[item.season] ?? [];

          return (
            <article key={item.season}>
              <div className="flex items-center gap-4">
                <SeasonIcon
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 text-secondary"
                  strokeWidth={1.8}
                />
                <h3 className="font-sans text-xl font-medium leading-snug text-primary sm:text-2xl">
                  {item.season} Season ({item.months})
                </h3>
              </div>

              <div
                aria-label={`${item.season} season months`}
                className="mt-6 grid grid-cols-6 gap-x-1.5 gap-y-2.5 sm:grid-cols-12 sm:gap-1.5"
              >
                {MONTHS.map((month) => (
                  <div key={month} className="min-w-0 text-center">
                    <span
                      aria-hidden="true"
                      className={`block h-1.5 rounded-sm ${
                        activeMonths.includes(month)
                          ? "bg-[#FDBE01]"
                          : "bg-slate-200"
                      }`}
                    />
                    <span
                      className={`mt-1 block font-sans text-[10px] sm:text-xs ${
                        activeMonths.includes(month)
                          ? "font-semibold text-primary"
                          : "text-slate-500"
                      }`}
                    >
                      {month}
                    </span>
                  </div>
                ))}
              </div>

              <p className="mt-5 font-sans text-sm font-semibold text-primary">
                {item.rating} <span className="font-normal text-slate-500">· {item.temp}</span>
              </p>
              <p className="mt-2 font-sans text-base leading-relaxed text-slate-600">
                {item.summary}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
