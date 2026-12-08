const fiscalYears = [
  {
    fyLabel: "2082/83",
    start: "2025-07-17",
    end: "2026-07-16",
    months: [
      ["Shrawan", "2025-07-17", "2025-08-16"],
      ["Bhadra", "2025-08-17", "2025-09-16"],
      ["Ashwin", "2025-09-17", "2025-10-17"],
      ["Kartik", "2025-10-18", "2025-11-16"],
      ["Mangsir", "2025-11-17", "2025-12-15"],
      ["Poush", "2025-12-16", "2026-01-14"],
      ["Magh", "2026-01-15", "2026-02-12"],
      ["Falgun", "2026-02-13", "2026-03-14"],
      ["Chaitra", "2026-03-15", "2026-04-13"],
      ["Baisakh", "2026-04-14", "2026-05-14"],
      ["Jestha", "2026-05-15", "2026-06-14"],
      ["Ashadh", "2026-06-15", "2026-07-16"],
    ],
  },
  {
    fyLabel: "2083/84",
    start: "2026-07-17",
    end: "2027-07-16",
    months: [
      ["Shrawan", "2026-07-17", "2026-08-16"],
      ["Bhadra", "2026-08-17", "2026-09-16"],
      ["Ashwin", "2026-09-17", "2026-10-17"],
      ["Kartik", "2026-10-18", "2026-11-16"],
      ["Mangsir", "2026-11-17", "2026-12-15"],
      ["Poush", "2026-12-16", "2027-01-14"],
      ["Magh", "2027-01-15", "2027-02-12"],
      ["Falgun", "2027-02-13", "2027-03-14"],
      ["Chaitra", "2027-03-15", "2027-04-13"],
      ["Baisakh", "2027-04-14", "2027-05-14"],
      ["Jestha", "2027-05-15", "2027-06-14"],
      ["Ashadh", "2027-06-15", "2027-07-16"],
    ],
  },
  {
    fyLabel: "2084/85",
    start: "2027-07-17",
    end: "2028-07-16",
    months: [
      ["Shrawan", "2027-07-17", "2027-08-16"],
      ["Bhadra", "2027-08-17", "2027-09-16"],
      ["Ashwin", "2027-09-17", "2027-10-16"],
      ["Kartik", "2027-10-17", "2027-11-15"],
      ["Mangsir", "2027-11-16", "2027-12-15"],
      ["Poush", "2027-12-16", "2028-01-13"],
      ["Magh", "2028-01-14", "2028-02-12"],
      ["Falgun", "2028-02-13", "2028-03-13"],
      ["Chaitra", "2028-03-14", "2028-04-12"],
      ["Baisakh", "2028-04-13", "2028-05-13"],
      ["Jestha", "2028-05-14", "2028-06-14"],
      ["Ashadh", "2028-06-15", "2028-07-16"],
    ],
  },
].map((year) => ({
  ...year,
  months: year.months.map(([nepaliMonth, start, end], index) => ({
    monthNumber: index + 1,
    nepaliMonth,
    start,
    end,
  })),
}));

const monthFormatter = new Intl.DateTimeFormat("en", {
  month: "long",
  timeZone: "UTC",
});
const shortDateFormatter = new Intl.DateTimeFormat("en", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function parseIsoDate(dateString) {
  if (typeof dateString !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
    return null;
  }
  const date = new Date(`${dateString}T00:00:00.000Z`);
  return Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== dateString
    ? null
    : date;
}

function resolveFiscalPeriod(adDateString) {
  const date = parseIsoDate(adDateString);
  if (!date) return null;

  const adDate = date.toISOString().slice(0, 10);
  const fiscalYear = fiscalYears.find((year) => adDate >= year.start && adDate <= year.end);
  if (!fiscalYear) return null;

  const month = fiscalYear.months.find((item) => adDate >= item.start && adDate <= item.end);
  if (!month) return null;

  const monthDate = parseIsoDate(month.start);
  const endDate = parseIsoDate(month.end);

  return {
    fyLabel: fiscalYear.fyLabel,
    monthNumber: month.monthNumber,
    nepaliMonth: month.nepaliMonth,
    adRangeLabel: `${shortDateFormatter.format(monthDate)} — ${shortDateFormatter.format(endDate)}`,
    adCalendarMonth: `${monthFormatter.format(date)} ${date.getUTCFullYear()}`,
  };
}

export { fiscalYears, resolveFiscalPeriod };
