/**
 * Old WordPress booking URLs → /book-a-call (ticket 206938).
 *
 * Sources omit the trailing slash (`trailingSlash: false`): `/path/` is first
 * normalised to `/path`, then redirected. Matching is case-insensitive.
 */
const OLD_BOOKING_PATHS = [
  "/30-minute-call-with-jeremy",
  "/30-minute-call-with-jeremy-original",
  "/book-a-businesswarrior-website-call",
  "/book-a-call-ej",
  "/book-a-call-f",
  "/book-a-call-fba",
  "/book-a-call-i",
  "/book-a-call-l",
  "/book-a-call-m",
  "/book-a-call-r",
  "/book-a-call-yt",
  "/book-a-discovery-call-with-chad",
  "/book-a-duct-tape-marketing-website-call",
  "/book-a-entrepreneurial-journey-interview",
  "/book-a-webinar-discovery-call",
  "/book-a-website-call",
  "/book-a-website-call-form",
  "/book-an-experience-reflection-interview",
  "/book-call-v2",
  "/booking-jd",
  "/business-warrior-website-book-a-call-form",
  "/cher",
  "/deskteam360-interview-schedule",
  "/deskteam360-schedule-businesswarrior-website-demo-call",
  "/deskteam360-schedule-demo-call",
  "/deskteam360-schedule-job-interview",
  "/deskteam360-schedule-website-demo-call",
  "/deskteam360-scheduler",
  "/deskteam360-website-interview",
  "/discovery-call",
  "/discovery-call-scheduled-thank-you",
  "/duct-tape-marketing-website-book-a-call-form",
  "/jd",
  "/jd-support-call-30",
  "/jd-support-call-60",
  "/onboard",
  "/onboarding-call-form",
  "/schedule-call-try-us-for-10",
  "/strategy-30-minute-call-with-jeremy",
  "/strategy-call-with-jeremy",
  "/website-discovery-call-scheduled-thank-you",
  "/white-label-website-call",
];

export function bookingRedirects() {
  return OLD_BOOKING_PATHS.map((source) => ({
    source,
    destination: "/book-a-call",
    statusCode: 301 as const,
  }));
}
