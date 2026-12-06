import { useState } from "react";
import { FaThumbsUp, FaTriangleExclamation } from "react-icons/fa6";

import Card from "../../components/ui/Card";
import Stars from "../../components/ui/Stars";
export function ReviewInsightsCard({ stats, praise, remark }) {
  const [expanded, setExpanded] = useState({});

  if (!stats) return null;

  const items = [
    {
      key: "praise",
      title: "أبرز إشادة",
      icon: <FaThumbsUp />,
      tone: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
      review: praise,
      emptyMessage: "لا توجد إشادة لعرضها حاليًا",
    },
    {
      key: "remark",
      title: "أبرز ملاحظة",
      icon: <FaTriangleExclamation />,
      tone: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
      review: remark,
      emptyMessage: "لا توجد ملاحظة لعرضها حاليًا",
    },
  ];

  return (
    <div className="space-y-5">
      {/* أبرز إشادة + أبرز ملاحظة */}
      <div className="grid items-start gap-5 md:grid-cols-2">
        {items.map(({ key, title, icon, tone, review, emptyMessage }) => (
          <Card
            key={key}
            as="article"
            padded={false}
            className={`flex flex-col p-4 ${
              expanded[key] ? "min-h-[210px]" : "h-[210px]"
            }`}
          >
            {/* العنوان والتقييم */}
            <header className="flex items-center justify-between gap-3">
              <h3 className="flex items-center gap-2 text-sm font-bold text-ink">
                <span
                  className={`grid size-9 shrink-0 place-items-center rounded-full ${tone}`}
                >
                  {icon}
                </span>

                {title}
              </h3>

              {review && <Stars value={review.rating} />}
            </header>

            {/* نص التعليق أو الحالة الفارغة */}
            {review ? (
              <>
                <p
                  className={`mt-3 text-sm leading-7 text-mute ${
                    expanded[key] ? "" : "line-clamp-3"
                  }`}
                >
                  {review.text || "لا يوجد تعليق لعرضه حاليًا"}
                </p>

                {review.text?.length > 150 && (
                  <button
                    type="button"
                    onClick={() =>
                      setExpanded((prev) => ({
                        ...prev,
                        [key]: !prev[key],
                      }))
                    }
                    className="mt-2 self-start text-sm font-semibold text-brand hover:underline"
                    aria-expanded={!!expanded[key]}
                  >
                    {expanded[key] ? "عرض أقل" : "اقرأ المزيد"}
                  </button>
                )}
              </>
            ) : (
              <p className="mt-3 flex flex-1 items-center justify-center text-center text-sm text-mute/70">
                {emptyMessage}
              </p>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
