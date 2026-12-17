# SAADI app

The SAADI Gymnastics parent app: an installable web app (PWA). Parents download it from the first section of saadigymnastics.co.uk.

- **Download page**: phones and computers see it first (same pattern as the NGL app). "Just looking? Open it here" carries on in the browser. `?gate` always shows it; `?app` skips it (links from the website straight to a tab, e.g. `?app#timetable`).
- **Book**: the same style as the website home page: quick-book tiles, a seasonal box (hides itself after its end date), age buttons and class cards, each opening its JustGo booking page.
- **Timetable**: Play Gym, Parent and Child, Pre-School, Recreational, SEN Play Gym, Home Education and Youth Gym classes by day (set by KEEP in tools/build_timetable.py), with its own JustGo Book link. **Prices** and **Term dates**.

## Keeping it up to date
- Prices, term dates, Book tab classes and seasonal box: edit `data.js`.
- Timetable: update the reception timetable (`areas/saadi/operations/docs/reception-claude-pack/3 - SAADI class timetable.md` in the workspace), then from this folder run
  `python -I tools/build_timetable.py "../../areas/saadi/operations/docs/reception-claude-pack/3 - SAADI class timetable.md"`.
- Icons: `python -I tools/make_icons.py ../SAADIHUB/icon-512.png`.
- Commit and push: GitHub Pages publishes in a minute or so. The app fetches fresh files each time it opens (network first).

No logins, no database, no personal data. Bookings happen in JustGo.
