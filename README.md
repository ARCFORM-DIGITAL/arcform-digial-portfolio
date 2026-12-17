# ARCFORM DIGITAL

The ARCFORM DIGITAL website is a responsive studio landing page and collection of interactive demonstration projects built with Next.js, React, and TypeScript.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Project structure

- `app/` contains the home route, root layout, global styles, and branded app icon.
- `app/contact/` contains the enquiry page and browser-side form validation. No email or backend integration is configured, so submissions are not sent or stored.
- `app/work/` contains the Apex Automotive, VANTA, and NEXUS IT case-study routes.
- `app/projects/` contains the interactive demonstrations and VANTA product routes linked from each case study.
- `components/` contains reusable portfolio sections, case-study layouts, visual previews, and interactive demo interfaces.
- `lib/demo-project-data.ts` contains the fictional VANTA product catalogue used by the store and product pages.
- `public/images/vanta/` contains optimized, locally stored lookbook photography for the VANTA concept.
- `public/` is available for static assets when needed.

The portfolio project cards link to both the case study and its interactive demonstration. Case studies describe the fictional brief, project approach, features, technologies, and a visual preview; use their return links to navigate back to the portfolio.

All demo businesses, products, tickets, users, and prices are fictional sample content. VANTA imagery is illustrative stock photography with digital brand marks; no VANTA products are sold. Forms, cart, checkout, and dashboard state are client-side demonstrations; nothing is sent, persisted, paid for, or fulfilled.

To receive real contact enquiries, connect a server-side form endpoint or email service, configure its credentials and destination address securely, and add server-side validation and spam protection.

Run `npm run lint` and `npm run build` to validate the project.
