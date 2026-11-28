# Amihan Cove — Hotel website sample

A four-page Angular 22 and Angular CLI sample for a beachfront stay in Moalboal, Cebu. It uses SCSS and includes Home, Rooms, Tours & Add-ons, and Contact / Map routes, plus direct Messenger and WhatsApp links.

## Run locally

```sh
npm install
npm start
```

The Angular CLI dev server runs at `http://localhost:5173`. Create a production build with `npm run build`; run unit tests with `npm test`.

## GitHub Pages

The production build uses the repository subpath `/Project-Proposal-New/`, and image and favicon URLs are relative to that base. Publish the contents of `dist/amihan-cove/browser` to GitHub Pages.

## Before presenting

- Replace the sample hotel name, rating, location details and room descriptions.
- Replace the sample contact links in `src/app/services/hotel-content.ts` with the hotel's real Messenger page, WhatsApp number, email and phone.
- Replace the approximate map in `src/app/pages/contact/contact.html` with the verified property pin.
- Use approved full-resolution photos in `public/images` for sharp display on large screens.
- Connect the inquiry form in `src/app/pages/contact/contact.ts` to the hotel's booking inbox. The demo currently does not send or store submissions.
- Confirm photo usage permissions before publishing. Google Fonts and the embedded Google Map require an internet connection.

Page titles and descriptions are configured in `src/app/app.routes.ts`; the shared Open Graph metadata is in `src/index.html`.
