import { FaWandMagicSparkles } from "react-icons/fa6";

function getSentence({ pPos, pNeg }) {
  if (pPos >= 60) {
    return `غالبية آراء الزوار إيجابية بنسبة ${pPos}%`;
  }

  if (pNeg >= 50) {
    return `غالبية آراء الزوار سلبية بنسبة ${pNeg}%`;
  }

  if (pPos >= 40 && pPos > pNeg) {
    return `آراء الزوار تميل للإيجابية (${pPos}%) مع بعض الملاحظات`;
  }

  if (pNeg >= 40 && pNeg > pPos) {
    return `آراء الزوار تميل للسلبية (${pNeg}%) مع بعض الإشادات`;
  }

  return `آراء الزوار متباينة: ${pPos}% إيجابية و${pNeg}% سلبية`;
}

const SEGMENTS = [
  { key: "pPos", label: "إيجابي", color: "bg-emerald-400" },
  { key: "pNeu", label: "محايد", color: "bg-amber-300" },
  { key: "pNeg", label: "سلبي", color: "bg-rose-400" },
];

export function SummaryCard({ stats }) {
  if (!stats) return null;

  return (
    <section
      aria-label="ملخص آراء الزوار"
      className="rounded-2xl bg-[#6C5BD9] p-5 text-white shadow-sm dark:bg-[#3B2C78] md:p-7"
    >
      <p className="flex items-center gap-2 text-xs font-medium text-white/80 md:text-sm">
        <FaWandMagicSparkles />
        ملخص الآراء
      </p>

      <p className="mt-2 text-lg font-bold leading-8 md:text-2xl">
        {getSentence(stats)}
      </p>

      {/* شريط النسب */}
      <div
        role="img"
        aria-label={`إيجابي ${stats.pPos}%، محايد ${stats.pNeu}%، سلبي ${stats.pNeg}%`}
        className="mt-5 flex h-3 gap-0.5 overflow-hidden rounded-full bg-white/20"
      >
        {SEGMENTS.map(
          (s) =>
            stats[s.key] > 0 && (
              <div
                key={s.key}
                className={s.color}
                style={{ width: `${stats[s.key]}%` }}
              />
            ),
        )}
      </div>

      {/* النسب */}
      <ul className="mt-4 grid grid-cols-3 gap-2 text-center">
        {SEGMENTS.map((s) => (
          <li key={s.key} className="rounded-xl bg-white/10 px-2 py-2.5">
            <p className="text-lg font-bold md:text-xl">{stats[s.key]}%</p>

            <p className="mt-0.5 flex items-center justify-center gap-1.5 text-xs text-white/80 md:text-sm">
              <span className={`size-2 rounded-full ${s.color}`} />
              {s.label}
            </p>
          </li>
        ))}
      </ul>

      <p className="mt-4 text-xs text-white/70">
        بناءً على {stats.total} تقييم
      </p>
    </section>
  );
}
