import { EVENT_DATE } from "./event-info";

const WEEKDAYS = [
  ["Sun", "Sunday"],
  ["Mon", "Monday"],
  ["Tue", "Tuesday"],
  ["Wed", "Wednesday"],
  ["Thu", "Thursday"],
  ["Fri", "Friday"],
  ["Sat", "Saturday"],
] as const;

const STARS = [
  { position: "-right-3 -top-3 h-4 w-4", delay: "0s" },
  { position: "-left-4 top-1/2 h-3 w-3 -translate-y-1/2", delay: "0.8s" },
  { position: "-bottom-2 right-0 h-2.5 w-2.5", delay: "1.6s" },
];

function Star({ className, delay }: { className: string; delay: string }) {
  return (
    <span aria-hidden="true" className={`absolute ${className}`}>
      <svg viewBox="0 0 24 24" className="date-star h-full w-full fill-brand-gold" style={{ animationDelay: delay }}>
        <path d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z" />
      </svg>
    </span>
  );
}

// Month grid built from the event date (UTC, so the server's time zone never shifts a day).
export default function EventCalendar() {
  const { year, monthIndex, day: eventDay } = EVENT_DATE;
  const firstWeekday = new Date(Date.UTC(year, monthIndex, 1)).getUTCDay();
  const daysInMonth = new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
  const monthName = new Intl.DateTimeFormat("en-US", { month: "long", timeZone: "UTC" }).format(
    new Date(Date.UTC(year, monthIndex, 1)),
  );
  const eventWeekday = WEEKDAYS[new Date(Date.UTC(year, monthIndex, eventDay)).getUTCDay()][1];

  const cells: (number | null)[] = [
    ...Array<null>(firstWeekday).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  while (cells.length % 7) cells.push(null);
  const weeks = Array.from({ length: cells.length / 7 }, (_, i) => cells.slice(i * 7, i * 7 + 7));

  return (
    <div className="-rotate-2 overflow-hidden rounded-2xl bg-brand-light shadow-[10px_10px_0_0_var(--color-brand-ink)] ring-1 ring-brand-ink/10">
      <p className="bg-brand-navy px-6 py-4 text-center font-heading text-xl font-bold tracking-wide text-brand-light">
        {monthName} {year}
      </p>

      <table className="w-full table-fixed border-collapse px-3 text-center">
        <caption className="sr-only">
          {monthName} {year}. The homecoming is on {eventWeekday}, {monthName} {eventDay}.
        </caption>
        <thead>
          <tr>
            {WEEKDAYS.map(([short, long]) => (
              <th key={short} scope="col" className="pb-1 pt-3 text-sm font-semibold text-brand-olive">
                <abbr title={long} className="no-underline">
                  {short}
                </abbr>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week, w) => (
            <tr key={w}>
              {week.map((day, d) =>
                day === eventDay ? (
                  <td key={d} className="py-1.5">
                    <span className="relative mx-auto flex h-10 w-10 items-center justify-center">
                      <span aria-hidden="true" className="date-ripple absolute inset-0 rounded-full border-2 border-brand-gold" />
                      <span aria-hidden="true" className="date-pulse absolute inset-0 rounded-full bg-brand-gold shadow-md" />
                      <span className="relative text-sm font-bold text-brand-ink">
                        {day}
                        <span className="sr-only">, event day</span>
                      </span>
                      {STARS.map((star) => (
                        <Star key={star.delay} className={star.position} delay={star.delay} />
                      ))}
                    </span>
                  </td>
                ) : (
                  <td key={d} className="py-1.5 text-sm text-brand-charcoal">
                    {day ?? ""}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="h-3" />
    </div>
  );
}
