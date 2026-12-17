# Player Registration Sheet Connection

## Spreadsheet

The user-provided spreadsheet is [Players Registrations](https://docs.google.com/spreadsheets/d/1_P61NmdwT0kWYztbzGe_7IaoXM6yIBuvGfXECkCku5A/edit). Its original `Registrations` tab is preserved. The `Registered Players List` tab is prepared for the website with these columns:

- Registered At
- Registration ID
- Player Name
- Phone Number
- Village
- Street
- Payment Option
- Payment Status
- Registration Fee (INR)

The tab has dropdowns for village, Gadelavalasa streets, Cash / Pay Later, and Pending / Paid, plus a filter and frozen header. The `Summary` tab calculates registration count, Paid/Pending counts, payments received, and amount pending at ₹200 per registration.

## Website flow

The site form collects player name, phone, village, street when the village is Gadelavalasa, and payment option. Name and phone are mandatory. Every submission starts as Pending. The organizer marks it Paid only after confirming receipt. The endpoint writes registrations only and does not return the player list.

The Apps Script source in `scripts/google-sheets-registration.gs` targets this exact spreadsheet. The Apps Script web app is deployed as version 2 with access set to Anyone and runs as the sheet owner. Its `/exec` URL is configured in `public/config.js` in the local site source. The form is configured to submit registrations, but no end-to-end registration has been submitted and the site source has not been published to the official website. Live registration syncing is therefore not yet confirmed.

The deployed endpoint runs as the spreadsheet owner and accepts public submissions. It appends registration rows but does not return or expose the player list. Keep the spreadsheet private and do not put account credentials or private API keys in the website. The official website still requires its separate publishing approval before the updated local configuration becomes live there.
