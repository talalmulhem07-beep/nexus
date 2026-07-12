# Bug Log

## Fixed

- Removed the unused backend workspace because the current website does not need Express or MongoDB.
- Removed the frontend `/api/contact` request because it would fail after removing the backend.
- Removed the Vite `/api` proxy because there is no local API server anymore.
- Updated the README so the run instructions match the frontend-only project.
- Improved button contrast by using dark text on the logo-inspired gold button color.
- Fixed Arabic hero layout so RTL text stays on the darker readable side of the image instead of overlapping the busy construction area.
- Updated the English and Arabic company titles across the site.

## Current Notes

- The contact form opens the visitor's email app with a prepared message. It does not store messages in a database.
- If database-backed messages are needed later, add a backend again and reconnect the form submission.
