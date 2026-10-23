import {
  Building2,
  CalendarClock,
  CircleCheck,
  CircleDollarSign,
  Info,
  Rocket,
  ShieldAlert,
  Smartphone,
  Sparkles,
  Target,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { QuickAnswerConfig } from "@/data/quickAnswers";

// Card-style version of QuickAnswer. Same content and the same server-rendered,
// semantic HTML (dl + table), so it stays quotable by search engines and AI
// assistants, just with a richer layout.

const factIcons: Record<string, LucideIcon> = {
  "What it is": Target,
  Platforms: Smartphone,
  "Typical cost": CircleDollarSign,
  "Typical timeline": CalendarClock,
  "Built by": Building2,
};

const noticeLabels = new Set(["India"]);

const platformChips = ["Android", "iOS", "Web", "Admin panel"];

export default function QuickAnswerCards({
  question,
  answer,
  facts,
  includes,
  comparison,
}: QuickAnswerConfig) {
  const mainFacts = facts.filter((f) => !noticeLabels.has(f.label));
  const notices = facts.filter((f) => noticeLabels.has(f.label));

  return (
    <section
      className="relative overflow-hidden py-16 md:py-24 bg-gradient-to-b from-sky-50/70 via-white to-white border-y border-slate-200/60"
      aria-labelledby="quick-answer-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#0ea5e90d_1px,transparent_1px),linear-gradient(to_bottom,#0ea5e90d_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_60%,transparent_100%)]"
        aria-hidden
      />
      <div className="pointer-events-none absolute -top-24 right-[-120px] h-[360px] w-[360px] rounded-full bg-sky-200/40 blur-3xl" aria-hidden />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Answer */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-100 bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700">
              <Sparkles className="h-3.5 w-3.5" aria-hidden />
              Quick answer
            </span>
            <h2
              id="quick-answer-heading"
              className="mt-4 font-outfit text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight text-slate-900"
            >
              {question}
            </h2>
            <p className="mt-5 text-base md:text-lg leading-relaxed text-slate-600">
              {answer}
            </p>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Platforms we build for">
              {platformChips.map((chip) => (
                <li
                  key={chip}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 shadow-sm"
                >
                  {chip}
                </li>
              ))}
            </ul>

            {includes && includes.length > 0 && (
              <div className="mt-8 rounded-2xl border border-slate-200/80 bg-white/80 p-6 shadow-sm backdrop-blur">
                <h3 className="font-outfit text-lg font-bold text-slate-900">
                  What&apos;s included
                </h3>
                <ul className="mt-4 space-y-3">
                  {includes.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed text-slate-700">
                      <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-sky-500" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Key facts */}
          <div className="lg:col-span-7">
            <dl className="grid gap-4 sm:grid-cols-2">
              {mainFacts.map((fact, idx) => {
                const Icon = factIcons[fact.label] ?? Info;
                // An odd last card spans the full row so the grid has no gap.
                const span = mainFacts.length % 2 === 1 && idx === mainFacts.length - 1 ? "sm:col-span-2" : "";
                return (
                  <div
                    key={fact.label}
                    className={`group relative ${span} rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(15,23,42,0.12)] transition-all duration-300 hover:-translate-y-0.5 hover:border-sky-200 hover:shadow-[0_12px_32px_-12px_rgba(14,165,233,0.25)]`}
                  >
                    <dt className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 text-white shadow-md shadow-sky-500/20">
                        <Icon className="h-5 w-5" aria-hidden />
                      </span>
                      <span className="font-outfit text-base font-bold text-slate-900">
                        {fact.label}
                      </span>
                    </dt>
                    <dd className="mt-3 text-sm leading-relaxed text-slate-600">
                      {fact.value}
                    </dd>
                  </div>
                );
              })}
            </dl>

            {notices.map((fact) => (
              <div
                key={fact.label}
                className="mt-4 flex gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 p-4"
              >
                <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden />
                <p className="text-sm leading-relaxed text-amber-900">
                  <strong className="font-semibold">{fact.label}: </strong>
                  {fact.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {comparison && (
          <div className="mt-16 md:mt-20">
            <h3 className="text-center font-outfit text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900">
              {comparison.title}
            </h3>
            <div className="mt-8 overflow-x-auto rounded-3xl border border-slate-200 bg-white shadow-[0_20px_50px_-24px_rgba(15,23,42,0.25)]">
              <table className="w-full min-w-[640px] text-left text-sm md:text-base">
                <thead>
                  <tr>
                    {comparison.columns.map((col, i) => {
                      if (i === 0) {
                        return (
                          <th key={i} scope="col" className="w-[22%] bg-slate-50 px-6 py-5">
                            <span className="sr-only">Compare</span>
                          </th>
                        );
                      }
                      const isFirst = i === 1;
                      const ColIcon = isFirst ? Rocket : Wrench;
                      return (
                        <th
                          key={col}
                          scope="col"
                          className={`px-6 py-5 ${isFirst ? "bg-sky-50" : "bg-indigo-50"}`}
                        >
                          <span className="flex items-center gap-2.5">
                            <span
                              className={`flex h-9 w-9 items-center justify-center rounded-lg text-white ${isFirst ? "bg-sky-500" : "bg-indigo-600"}`}
                            >
                              <ColIcon className="h-4.5 w-4.5" aria-hidden />
                            </span>
                            <span className="font-outfit text-lg font-bold text-slate-900">
                              {col}
                            </span>
                          </span>
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody>
                  {comparison.rows.map((row) => (
                    <tr key={row[0]} className="border-t border-slate-100 align-top">
                      <th
                        scope="row"
                        className="bg-slate-50 px-6 py-4 font-semibold text-slate-900"
                      >
                        {row[0]}
                      </th>
                      {row.slice(1).map((cell, i) => (
                        <td
                          key={i}
                          className={`px-6 py-4 leading-relaxed text-slate-600 ${i === 0 ? "bg-sky-50/30" : "bg-indigo-50/30"}`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
