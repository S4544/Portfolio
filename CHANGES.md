# Portfolio improvements

This repository remains a plain HTML, CSS and vanilla JavaScript site. The existing visual direction, layout structure, colors, fonts and interactions were retained; no YouTube channel link or timeline entry was added, as requested.

## Implemented

1. **Social preview and SEO:** Added `assets/og-image.png` (1200 × 630), Open Graph and Twitter card metadata, matching production `og:url` and canonical URL, the requested page title and Person JSON-LD.
2. **Contact form:** Replaced the mailto-only submit handler with a same-origin `/api/contact` Vercel function using Resend. Added client/server validation, a hidden honeypot, inline sending/success/error states and a direct-email fallback. The serverless in-memory IP limit is 3 requests per 10 minutes per warm instance; use a shared store such as Upstash for a strict cross-instance limit.
3. **Phone privacy:** Removed the phone number and `tel:` links from the contact section and HTML résumé.
4. **GitHub stats:** Added a 5-second timeout, one-hour localStorage cache, loading shimmer and offline fallback. Last verified public values: 19 repositories, 0 followers, 0 following.
5. **Project images:** Added local BizFlow, Spark and CoursePortal images with descriptive alt text, dimensions, lazy loading and async decoding. NearBites has an optional local image slot and keeps its map illustration until a real screenshot is added.
6. **Case studies:** Added structured problem, role, technology stack, key decisions, result, outcome and optional links/screenshots for BizFlow, Spark, NearBites and CoursePortal. The modal supports keyboard focus handling, Tab trapping, Escape, backdrop click and focus restoration.
7. **Recruitment messaging and outcomes:** Updated the availability CTA and added a per-project outcome line. Unknown outcome metrics are explicitly marked as TODOs.
8. **Résumé and certifications:** Kept the HTML résumé link. Certification cards use `verifyUrl` fields and become external verification links when real URLs are supplied.
9. **Accessibility and performance:** Added reduced-motion handling and refreshed the PWA service-worker cache version to avoid stale JavaScript and assets.

## Environment variables

Set these in Vercel for the environments you use, then redeploy:

- `RESEND_API_KEY` — required Resend API key.
- `CONTACT_TO_EMAIL` — required inbox for portfolio enquiries.
- `RESEND_FROM_EMAIL` — optional sender identity. For production, use an address on a domain verified in Resend.

Secrets must remain in Vercel environment settings, never in client-side code or Git.

## TODO(swapnil)

- [ ] Configure `RESEND_API_KEY` and `CONTACT_TO_EMAIL` in Vercel (and optionally `RESEND_FROM_EMAIL` with a verified sender domain), then test actual message delivery.
- [ ] Add a genuine NearBites Android screenshot at `assets/nearbites-app.jpg`. Until then, the current NearBites map illustration remains visible.
- [ ] Add verified result metrics for BizFlow: active testers, businesses onboarded or features shipped.
- [ ] Add verified result metrics for Spark: testers, successful matches or features shipped.
- [ ] Add verified result metrics for NearBites: student testers, vendors onboarded or features shipped.
- [ ] Add verified result metrics for CoursePortal: courses listed, users/testers or features shipped.
- [ ] Verify the current BizFlow table, policy and test counts before publishing them in a case study.
- [ ] Verify the live Spark sign-in, matching and chat flows before describing them as production-verified.
- [ ] Add a verified NearBites demo, tester or feature count.
- [ ] Verify the CoursePortal course and sign-in routes.
- [ ] Supply direct Google credential verification URLs for both certification `verifyUrl` fields.
- [ ] Add `assets/Swapnil-Kharabe-Resume.pdf`; then add a Download PDF button next to the existing HTML résumé link.
- [ ] Refresh the GitHub fallback baseline if the public profile counts change.

## Verification notes

- JavaScript syntax checks passed for `assets/app.js` and `api/contact.js`.
- Production browser checks passed for the four project cards, project images, case-study content and links, modal focus/keyboard behavior, phone removal, reduced-motion behavior, and GitHub stats fallback with the GitHub API blocked.
- Local endpoint checks passed for invalid input (400), honeypot drop (200) and the fourth request rate limit (429). The endpoint returned 503 when the Resend environment variables were absent, as expected.
- Final mobile Lighthouse scores on the production alias: Performance 99, Accessibility 96, Best Practices 96, SEO 100. All four exceed the requested 90 threshold. Remaining sub-audits: some existing muted text does not reach a 4.5:1 contrast ratio, and the optional NearBites screenshot existence probe returns 404 while `assets/nearbites-app.jpg` is not yet supplied.
- The initial Lighthouse baseline on a deployment-specific Vercel hostname measured Performance 99, Accessibility 96, Best Practices 100, SEO 66. That hostname carried `X-Robots-Tag: noindex`, so the baseline SEO score is not directly comparable with the final production-alias score.
- Actual Resend delivery and LinkedIn Post Inspector preview were not verified: mail credentials are not configured in Vercel and the LinkedIn inspector requires an authenticated external session.


## Recruiter-focused portfolio update

- Project cards now expose live demos and public source repositories wherever available; NearBites is clearly identified as a team capstone with a private source repository.
- Case-study results and project outcome lines now use qualitative descriptions rather than public TODO placeholders or unverified metrics.
- The GitHub section surfaces the public BizFlow, Spark and CoursePortal repositories.
- The Journey timeline includes the Easy2IT IT internship selection. Role, start date and responsibilities are intentionally not claimed until confirmed after onboarding.
- The HTML résumé now features the same four projects as the portfolio: BizFlow, Spark, NearBites and CoursePortal.
- Skill descriptions point to projects where the technology appears in the featured work; no percentage proficiency bars are used.

YouTube channel links and timeline entries are intentionally not included.
