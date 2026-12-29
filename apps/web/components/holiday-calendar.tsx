import { L } from "@/lib/use-lang";
import { fmtDay } from "@/lib/pages";
import type { Holiday } from "@/lib/server/store";

export function HolidayCalendar({ holidays }: { holidays: Holiday[] }) {
  if (holidays.length === 0) return null;
  return (
    <div className="mb-14">
      <h2 className="text-burgundy mb-2 text-2xl font-semibold">
        <L en="Holiday calendar" ar="التقويم الرسمي للعطلات" />
      </h2>
      <p className="text-ink/70 mb-4 text-sm">
        <L
          en="Expected dates depend on moon sighting and can change."
          ar="التواريخ المتوقعة تعتمد على رؤية الهلال وقد تتغير."
        />
      </p>
      <div className="overflow-x-auto rounded-xl border border-neutral-200 bg-white">
        <table className="text-ink w-full text-start text-sm">
          <thead className="bg-burgundy-100">
            <tr>
              <th className="px-4 py-3 text-start">
                <L en="Holiday" ar="العطلة" />
              </th>
              <th className="px-4 py-3 text-start">
                <L en="Dates" ar="التواريخ" />
              </th>
              <th className="px-4 py-3 text-start">
                <L en="Status" ar="الحالة" />
              </th>
            </tr>
          </thead>
          <tbody>
            {holidays.map((h) => (
              <tr key={h.id} className="border-t border-neutral-200">
                <td className="px-4 py-3 font-medium">
                  <L en={h.name_en} ar={h.name_ar || h.name_en} />
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  {h.to && h.to !== h.from ? `${fmtDay(h.from)} – ${fmtDay(h.to)}` : fmtDay(h.from)}
                </td>
                <td className="px-4 py-3">
                  {h.expected ? (
                    <L en="Expected, subject to moon sighting" ar="متوقع، يخضع لرؤية الهلال" />
                  ) : (
                    <L en="Fixed date" ar="تاريخ ثابت" />
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
