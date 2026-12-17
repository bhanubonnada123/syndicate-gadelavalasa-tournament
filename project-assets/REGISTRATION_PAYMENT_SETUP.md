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

The Apps Script source in `scripts/google-sheets-registration.gs` targets this exact spreadsheet. The public website endpoint remains unconfigured until the script is deployed as a web app and the returned `/exec` URL is placed in `public/config.js`. Until then, the registration page tells players their details were not saved.

Deploying the web app as the spreadsheet owner and allowing public form submissions creates a public, write-only registration endpoint. Keep the spreadsheet private. Do not put account credentials or private API keys in the website. The endpoint deployment is the remaining step before registrations can sync automatically.
