/**
 * Options for the project enquiry form at /start. Sprints keep their own,
 * tighter options in lib/sprint.ts; these cover full builds as well.
 */
export const PROJECT_BUDGETS = [
  "Under $1,000",
  "$1,000-5,000",
  "$5,000-10,000",
  "$10,000-20,000",
  "$20,000+",
  "Not sure yet",
] as const;

export const PROJECT_TIMELINES = [
  "As soon as possible",
  "Within a month",
  "In 1 to 3 months",
  "Flexible",
] as const;
