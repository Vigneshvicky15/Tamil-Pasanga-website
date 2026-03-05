# Tamil Pasanga Packers and Movers – Website

A modern, premium, responsive business website for **Tamil Pasanga Packers and Movers**, a logistics and relocation service operating across Chennai. Built for **online booking and lead generation** with a dark, high-contrast UI.

## Features

- **12 sections**: Hero, Services, Why Choose Us, Moving Process, Pricing Packages, Testimonials, FAQ, Online Booking Form, Price Estimate Calculator, Chennai Coverage, Google Maps, Footer
- **Booking form** with client-side validation; submissions stored in `localStorage` (ready for backend integration)
- **Price estimate calculator** (frontend-only) based on house size, distance, floor, lift, and packing
- **Floating WhatsApp** and **Call Now** CTAs using centralised contact details
- **Admin UI** at `/admin`: manage booking requests, testimonials, and pricing packages (frontend-only; no backend required)
- **Accessible**, **responsive**, **SEO-friendly** structure

## Tech stack

- **React 18** (Vite)
- **Tailwind CSS** (primary styling) + **Bootstrap** (Accordion, utilities)
- **React Router v6**
- **Lucide React** icons

## Install and run

```bash
# Install dependencies
npm install

# Start dev server (default: http://localhost:5173)
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

## Environment

Optional: copy `.env.example` to `.env` and set `VITE_API_BASE_URL` and `VITE_CONTACT_EMAIL` when you add a backend. The app works without a backend; booking data is stored in the browser (`localStorage`) and visible in the admin panel.

## Admin panel

- **URL**: `/admin`
- **Sections**: Bookings (list/delete), Testimonials (add/delete), Pricing (edit package names and amounts)
- **Note**: No authentication; data is stored in this browser only. For production, connect to a real API and add auth.

## Contact details (single source)

All contact info is in `src/utils/constants.js`:

- Phone: +91 9745817474, +91 8220196716  
- WhatsApp: +91 9745817474  
- Email: tamilpasangapackersmovers@gmail.com  
- Address: No.25 Thangavel Street, Lakshmi Puram, West Tambaram, Chennai, Chengalpattu, 600045, Tamil Nadu, India  

## Project structure

```
src/
  components/   ui, layout, sections, forms
  pages/        HomePage, AdminPage
  layouts/      MainLayout, AdminLayout
  hooks/        useScrollAnimation, useNavbarShrink, useCountUp, useLocalStorage
  utils/        constants, priceEstimator, validation
  admin/        mockBookings, mockTestimonials
  styles/       index.css, animations.css
```

## Licence

Private / business use.
