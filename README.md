# SmartLib — Campus Library Availability Website

A responsive front-end prototype for a campus library discovery and study-space availability system.

## What is included
- Searchable sample book catalogue (title, author, subject and catalogue code)
- Category and availability filters
- Book detail view with sample shelf location and copy count
- Save-book interaction using browser local storage
- Interactive sample study-seat map
- Responsive layouts for desktop, tablet and mobile
- Problem/solution and workflow sections

## Run locally
No build tools or package installation are required.

1. Extract the ZIP.
2. Open `index.html` in a modern browser.

For a local development server, run this command from the project folder:
```bash
python -m http.server 8000
```
Then open `http://localhost:8000`.

## Deploy
This is a static website and can be hosted on GitHub Pages, Netlify, Vercel (static deployment), or any standard static web host. Upload the contents of this folder; `index.html` must remain at the site root.

## Important prototype limitations
This version is a front-end demonstration. All book records, copy counts, shelf locations and seat occupancy are fictional sample data. It does not connect to a college library database, authenticate students, issue/return books, make reservations, or receive live seat updates. The seat selector is a preview only. Saved books are stored locally in the current browser.

Before a real deployment, replace the sample catalogue with verified library records and connect a secure backend/API to the institution's library management system. Define how inventory and seat occupancy are updated, who can administer records, and what student data is collected.

## Suggested next development phase
1. Confirm the library's actual catalogue fields and circulation rules.
2. Interview students and library staff to validate the main pain points.
3. Choose a backend and database.
4. Add student/admin authentication and role-based permissions.
5. Integrate live inventory and seat status.
6. Test accessibility, mobile usability, security and data accuracy.

## File structure
- `index.html` — page structure and content
- `styles.css` — visual design and responsive layout
- `app.js` — catalogue data and front-end interactions

## Research and design references
The interface uses common library-discovery patterns such as a unified search, understandable result records, availability and location details, and user-centred usability.

- Imler, B. & Eichelberger, M. (2017), *Optimizing Discovery Systems to Improve User Experience: The Innovative Librarian's Guide*. Bloomsbury. [Publisher overview](https://www.bloomsbury.com/uk/optimizing-discovery-systems-to-improve-user-experience-9781440843839/)
- Brown, A., Roberts, M. & Prakash, N. (2025), *Usability Test: WorldCat Discovery*, Duke University Libraries. [Report](https://dukespace.lib.duke.edu/bitstreams/d46866f0-4398-4511-9125-3b8890a99a2b/download)
- Adegun et al. (2025), *Information access through web OPAC in university libraries in Tamil Nadu: A study*. [Journal article](https://journals.sagepub.com/doi/full/10.1177/09557490251400534)

These references inform the discovery and usability direction; they do not validate the fictional sample inventory or establish that this prototype is integrated with a real library.
