# Swapnil Kharabe — Developer Portfolio

A responsive, interactive portfolio for Swapnil Kharabe, Software Developer and final-year Diploma Computer Engineering student at Government Polytechnic Pune.

## Live website

https://portfolio-s4544s-projects.vercel.app/

## What is included

- Responsive portfolio with project explorer, case-study dialogs and searchable technology stack
- Interactive terminal with working commands
- Live GitHub profile/repository metrics fetched from the public GitHub API
- Theme switcher, keyboard command palette, scroll progress and accessible mobile navigation
- Contact form that sends enquiries through a Vercel serverless function and Resend (requires Vercel environment variables)
- Printable HTML résumé page with a browser Save as PDF action
- Installable PWA shell with offline caching
- GitHub Actions workflow for automatic deployment to GitHub Pages

## Tech

HTML5, CSS3, vanilla JavaScript, Vercel Functions, Resend, Web App Manifest and Service Worker.

## Run locally

Open index.html in a browser, or run a local static server from this folder. No build step or environment variables are required.

## Deployment

This repository is connected to Vercel. Pushes to `main` are automatically deployed by the linked Vercel project.

- **Production:** https://portfolio-s4544s-projects.vercel.app/
- **Résumé:** https://portfolio-s4544s-projects.vercel.app/resume.html
- **Deployment project:** https://vercel.com/s4544s-projects/portfolio

## Project links

- BizFlow: https://github.com/S4544/Bizflow
- Spark: https://github.com/S4544/spark-dating
- GitHub profile: https://github.com/S4544

© Swapnil Kharabe.


## Contact form configuration (Vercel)

The contact form posts to the same-origin Vercel function at `/api/contact` and sends mail with Resend. Add these Environment Variables to the Vercel project for **Production, Preview and Development** as appropriate:

- `RESEND_API_KEY` — a Resend API key with permission to send email.
- `CONTACT_TO_EMAIL` — the inbox that should receive portfolio enquiries.
- `RESEND_FROM_EMAIL` — optional sender identity, for example `Swapnil Portfolio <hello@your-verified-domain.com>`. If omitted, the function uses Resend's test sender; a verified sending domain is recommended for production.

After setting the variables, redeploy the project. Do not add these secrets to client-side files or commit them to GitHub.

The endpoint validates all fields, silently discards submissions that fill the hidden honeypot and applies an instance-local limit of three submissions per IP per ten minutes. On Vercel's serverless runtime, this in-memory limit is per warm function instance; use a shared store such as Upstash Redis for a strict cross-instance limit.
