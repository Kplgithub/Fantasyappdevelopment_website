import { QuickAnswerConfig } from "@/data/quickAnswers";

// Short, answer-first summary near the top of a page. Plain server-rendered HTML
// (no animation) so search engines and AI assistants can quote it directly.
export default function QuickAnswer({
  question,
  answer,
  facts,
  comparison,
}: QuickAnswerConfig) {
  return (
    <section
      className="py-12 md:py-16 bg-brand-light border-y border-slate-200/60"
      aria-labelledby="quick-answer-heading"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          id="quick-answer-heading"
          className="font-outfit text-2xl md:text-3xl font-bold text-slate-900"
        >
          {question}
        </h2>
        <p className="mt-4 text-base md:text-lg leading-relaxed text-slate-700">
          {answer}
        </p>

        <div className="mt-8 overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-left text-sm md:text-base">
            <caption className="sr-only">Key facts</caption>
            <tbody>
              {facts.map((fact) => (
                <tr
                  key={fact.label}
                  className="border-b border-slate-100 last:border-0"
                >
                  <th
                    scope="row"
                    className="w-1/3 px-4 py-3 font-semibold text-slate-900 align-top"
                  >
                    {fact.label}
                  </th>
                  <td className="px-4 py-3 text-slate-700">{fact.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {comparison && (
          <div className="mt-10">
            <h3 className="font-outfit text-xl md:text-2xl font-bold text-slate-900">
              {comparison.title}
            </h3>
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-white">
              <table className="w-full min-w-[560px] text-left text-sm md:text-base">
                <thead className="bg-slate-50">
                  <tr>
                    {comparison.columns.map((col, i) => (
                      <th
                        key={col || i}
                        scope="col"
                        className="px-4 py-3 font-semibold text-slate-900"
                      >
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {comparison.rows.map((row) => (
                    <tr
                      key={row[0]}
                      className="border-t border-slate-100 align-top"
                    >
                      <th
                        scope="row"
                        className="px-4 py-3 font-semibold text-slate-900"
                      >
                        {row[0]}
                      </th>
                      {row.slice(1).map((cell, i) => (
                        <td key={i} className="px-4 py-3 text-slate-700">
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
