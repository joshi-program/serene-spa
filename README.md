# Serene Spa

A college web development project for a spa in the Silver City area of Dehradun. The site uses plain HTML, CSS and JavaScript.

## Run locally

Open `index.html` in a browser.

- `index.html` contains the page sections and enquiry form.
- `styles.css` defines the layout and mobile styles.
- `business.js` contains the treatment menu and business contact settings.
- `app.js` renders treatments, checks form input, and builds the enquiry message.
- `assets/spa-interior.webp` is an AI-generated illustrative image. It depicts a generic spa room.

## Business details and enquiry

The published menu covers massage services, sauna and steam bath. The location link points to the Silver City area. The page prepares an enquiry in the browser, and the visitor can call the business to confirm availability and rates.

Update the approved details in `business.js`. To add WhatsApp after the business confirms it, set `whatsapp` to the approved public WhatsApp number in international digits, with the country code and without the plus sign or separators. The form opens a prepared WhatsApp message. The customer sends it in WhatsApp and the spa confirms availability. With no configured WhatsApp number the form previews a message locally.

## GitHub Pages

The site is published from the root of the `main` branch.
