# Wedding Website (Customizable Template)

This is a simple wedding landing page inspired by modern single-page invitation sites.

## Quick start

Open `index.html` directly in your browser, or run a local server:

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173`.

## Customize your wedding details

Edit the `weddingConfig` object in `script.js`:

- `coupleNames`
- `weddingDateISO` (used for countdown)
- `weddingDateText` (human-readable date)
- `locationHero`
- `ceremonyTime`
- `ceremonyLocation`
- `receptionTime`
- `receptionLocation`
- `rsvpEmail` (currently set to `tjarrie.vdw@gmail.com`)
- `rsvpSubject` (currently set to `RSVP Test`)
- `footerText`

## RSVP behavior

The RSVP section now includes a form with these fields:

- Full Name
- Email Address
- Attendance status
- Number of guests
- Dietary requirements
- Message for the couple

When users click **Send RSVP Email**, the site opens their default email app with:

- recipient = `rsvpEmail`
- subject = `rsvpSubject`
- body populated from the form fields

## Customize the layout/content

- Main structure and section text: `index.html`
- Colors, spacing, fonts, and responsive behavior: `styles.css`
- Dynamic countdown and RSVP mailto behavior: `script.js`
