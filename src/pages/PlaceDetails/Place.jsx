import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { FaChevronLeft, FaStar } from "react-icons/fa6";

import Card from "../../components/ui/Card";
import Chip from "../../components/ui/Chip";
import Stars from "../../components/ui/Stars";
import { EmptyState } from "../../components/ui/States";

import { getPlace, getReviews, CATEGORY_LABEL } from "./data";
import { SummaryCard } from "./ReviewSummary";
import { ReviewInsightsCard } from "./SummaryCard";
import { getSentiment } from "./getSentiment";

const PAGE = 6;

const SORTS = [
  { key: "all", label: "الكل" },
  { key: "top", label: "الأعلى تقييمًا" },
  { key: "low", label: "الأقل تقييمًا" },
];

const TABS = [
  { key: "info", label: "نظرة عامة " },
  { key: "reviews", label: "التعليقات" },
];

export default function Place() {
  const { id } = useParams();
  const navigate = useNavigate();
  const place = getPlace(id);

  const [tab, setTab] = useState("info");
  const [sort, setSort] = useState("all");
  const [visible, setVisible] = useState(PAGE);

  const all = useMemo(
    () => getReviews(id).map((r, i) => ({ ...r, _id: i })),
    [id],
  );

  const list = useMemo(() => {
    if (sort === "all") return all;

    return [...all].sort((a, b) =>
      sort === "top" ? b.rating - a.rating : a.rating - b.rating,
    );
  }, [all, sort]);

  const stats = useMemo(() => getSentiment(all), [all]);

  const praise = useMemo(() => all.find((r) => r.rating === 5) ?? null, [all]);

  const remark = useMemo(() => {
    if (!all.length) return null;

    const lowest = all.reduce((min, r) => (r.rating < min.rating ? r : min));

    return lowest.rating <= 3 ? lowest : null;
  }, [all]);

  if (!place) {
    return <EmptyState title="المكان غير موجود" />;
  }

  return (
    <div dir="rtl" className="min-h-screen bg-bg font-sans text-mute">
      <div className="mx-auto max-w-5xl px-4 pb-12 pt-4 md:px-8 md:pt-8">
        {/* زر الرجوع */}
        <div className="mb-5 flex justify-end">
          <button
            onClick={() => navigate(-1)}
            aria-label="رجوع"
            className="grid size-11 place-items-center rounded-full bg-brand-light text-white dark:bg-card"
          >
            <FaChevronLeft />
          </button>
        </div>

        {/* عنوان المكان */}
        <header className="mb-5">
          <h1 className="text-2xl font-bold text-ink md:text-4xl">
            {place.name}
          </h1>

          <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm md:text-base">
            <FaStar className="text-star" />
            <span>{place.rating}</span>
            <span>{CATEGORY_LABEL[place.category] ?? place.category}</span>
            <span>•</span>
            <span>{place.city}</span>
            <span>•</span>
            <span>{place.reviews} مراجعة</span>
          </p>
        </header>

        {/* التبويبات */}
        <div
          role="tablist"
          aria-label="أقسام الصفحة"
          className="flex w-full gap-1 rounded-2xl bg-card p-1.5 md:inline-flex md:w-auto"
        >
          {TABS.map((t) => {
            const active = tab === t.key;

            return (
              <button
                key={t.key}
                role="tab"
                id={`tab-${t.key}`}
                aria-selected={active}
                aria-controls={`panel-${t.key}`}
                onClick={() => setTab(t.key)}
                className={`flex-1 rounded-xl px-5 py-3 text-sm font-bold transition-colors md:flex-none md:px-8 md:text-base ${
                  active ? "bg-brand text-white" : "text-mute hover:text-ink"
                }`}
              >
                {t.label}
                {t.key === "reviews" && ` (${all.length})`}
              </button>
            );
          })}
        </div>

        {/* التاب الأول */}
        {tab === "info" && (
          <div
            role="tabpanel"
            id="panel-info"
            aria-labelledby="tab-info"
            className="mt-5"
          >
            {all.length > 0 && (
              <section className="mt-6 space-y-5">
                <div>
                  <SummaryCard stats={stats} />
                </div>

                <ReviewInsightsCard
                  stats={stats}
                  praise={praise}
                  remark={remark}
                />
              </section>
            )}
          </div>
        )}

        {/* التاب الثاني */}
        {tab === "reviews" && (
          <section
            role="tabpanel"
            id="panel-reviews"
            aria-labelledby="tab-reviews"
            className="mt-5"
          >
            {all.length === 0 ? (
              <EmptyState title="لا توجد آراء لهذا المكان بعد" />
            ) : (
              <>
                {/* الترتيب والعدد */}
                <div className="flex flex-wrap items-center gap-2">
                  {SORTS.map((s) => (
                    <Chip
                      key={s.key}
                      active={sort === s.key}
                      onClick={() => {
                        setSort(s.key);
                        setVisible(PAGE);
                      }}
                    >
                      {s.label}
                    </Chip>
                  ))}

                  <p className="ms-auto text-sm text-mute">{list.length} رأي</p>
                </div>

                {/* التعليقات */}
                <div className="mt-4 grid gap-3 md:grid-cols-2 md:gap-5">
                  {list.slice(0, visible).map((r) => (
                    <Card
                      as="article"
                      padded={false}
                      className="p-4 md:p-6"
                      key={r._id}
                    >
                      <header className="flex items-center justify-between gap-3">
                        <Stars value={r.rating} />

                        <span className="text-xs text-mute md:text-sm">
                          {r.date}
                        </span>
                      </header>

                      <p className="mt-3 text-sm leading-7 text-mute md:text-base">
                        {r.text}
                      </p>
                    </Card>
                  ))}
                </div>

                {visible < list.length && (
                  <button
                    onClick={() => setVisible((v) => v + PAGE)}
                    className="mx-auto mt-6 block rounded-xl bg-brand px-8 py-3 font-bold text-white transition-colors hover:bg-brand-dark"
                  >
                    عرض المزيد
                  </button>
                )}
              </>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
