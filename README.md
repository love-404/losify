# Lost & Found (MERN + Tailwind)

A simple campus lost-and-found website.
Browse Items stays empty until students report items.

## Run it

You need **Node.js 18+** and **MongoDB** running (local MongoDB or a MongoDB Atlas link).

```bash
npm run install-all     # installs root, server and client packages
npm run dev             # starts backend (port 5000) and frontend (port 5173)
```

Open **http://localhost:5173** in Chrome.

The database address is in `server/.env`. Change `MONGO_URI` if you use Atlas.

## How the site works

1. A student registers / logs in.
2. They report a lost or found item (photo is optional).
3. Items show on Home and Browse Items.
4. Someone clicks an item and sends a claim request.
5. The reporter opens **My Claims → Requests on my items** and clicks *Share contact* or *Reject*.
6. After *Share contact*, the other student sees the reporter's phone and email on the item page.
7. The reporter can click *Mark as recovered* or *Delete* on their own item.

## Folders

```
server/
  server.js         starts Express and connects to MongoDB
  models/           User, Item, Claim (database shapes)
  routes/           auth, items, claims, stats (API endpoints)
  middleware/       auth.js (login check), upload.js (photo upload)
  uploads/          uploaded photos are saved here
client/src/
  App.jsx           list of pages (routes)
  api.js            helper to call the backend + small shared functions
  index.css         Tailwind colours, font and a few reusable styles
  pages/            Home, Browse, ReportItem, ItemDetails, MyClaims, About, Login, Register
  components/       Navbar, Footer, ItemCard
  context/          AuthContext.jsx (who is logged in)
```

## Easy changes

- Font: `client/index.html` (Google Fonts link) and `client/src/index.css` (`--font-sans`)
- Colours: `client/src/index.css` (`@theme`)
- Locations list: `client/src/api.js`
- About page text: `client/src/pages/About.jsx`
