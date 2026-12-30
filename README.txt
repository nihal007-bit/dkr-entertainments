DKR ENTERTAINMENTS WEBSITE

A responsive creative agency website built with Vite, HTML, CSS, and JavaScript.

LOCAL PREVIEW
1. Install Node.js 20.19+ or 22.12+.
2. Run: npm ci
3. Run: npm run dev
4. Open http://127.0.0.1:5173/

PRODUCTION BUILD
Run: npm run build
The standalone static website is generated in dist/client.
Run: npm run preview
Open http://127.0.0.1:4173/

DEPLOYMENT
Upload the contents of dist/client to a static web host, preserving the assets
and images folders. The build command is npm run build and the output directory
is dist/client. This project requires no database or server environment variables.
Sites publishing was unavailable in the connected workspace at handoff.
After choosing a production domain, update og:image in index.html to an absolute
URL on that domain, and add a canonical URL before the final production build.

CONTENT AND CONTACT
Page content and layout: index.html
Base styles: src/style.css
Purple-and-cream brand styling and responsive redesign: src/brand.css
Gallery, dialogs, testimonials, and enquiry behaviour: src/main.js
Optimized images: public/images
Source images from the supplied DKR Wix website: assets/source
To regenerate responsive WebP images: npm run images
Fonts are bundled locally; the brand film streams from the original Wix CDN.

BRAND REDESIGN
The supplied DKR logo is used in the header, footer, and favicon. The original
image is preserved in assets/brand/dkr-logo-original.jpg; the optimized web
version is public/images/dkr-logo.webp. CSS frames its artwork without redrawing
the logo. The redesign adds a cinematic hero, three-column desktop portfolio,
project navigation controls, a process section, and expandable client FAQs.

The enquiry form validates visitor input and prepares a reviewable brief with
email and WhatsApp links. Visitors finish sending in their selected app. The
website does not submit messages automatically, store leads, or include a CRM.
No test enquiries were sent. Email, phone, social links, client names, portfolio
images, and testimonial excerpts were taken from the supplied reference site.

VERIFICATION
Production build; 320px, 390px, 768px and desktop layouts; project filtering and
details; mobile navigation; service panels; testimonial navigation; required
form fields and service selection; prepared email/WhatsApp links; video playback
and pause on close; browser console. Dependency audit: zero known vulnerabilities.
