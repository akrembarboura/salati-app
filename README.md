# Salati App — مواقيت الصلاة

> A clean, real-time Islamic prayer times web app for all Tunisian cities.

![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react)
![MUI](https://img.shields.io/badge/MUI-v5-007FFF?style=flat-square&logo=mui)
![Aladhan API](https://img.shields.io/badge/API-Aladhan-green?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)

---

##  Preview

><img width="1875" height="851" alt="image" src="https://github.com/user-attachments/assets/abfe7c2b-08a7-41a4-acbb-93464ca25c3d" />



---

##  Features

- **Live clock** — updates every second in real time
- **All 24 Tunisian cities** — full governorate coverage
- **Next prayer highlight** — automatically detects and highlights the upcoming prayer
- **5 daily prayers** — Fajr, Dhuhr, Asr, Maghrib, Isha with custom imagery
- **Loading & error states** — graceful handling of API failures
- **Responsive layout** — works on mobile and desktop

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| React 18 | UI framework |
| Material UI (MUI v5) | Component library |
| Axios | HTTP requests |
| Moment.js | Date & time formatting |
| Aladhan API | Prayer times data |

---

## 📁 Project Structure

```
src/
├── assets/
│   └── salti-app/          # Prayer images (sobh, dhohr, asr, maghreb, ichaa)
├── components/
│   ├── MainContent.jsx     # Main layout & logic
│   └── Prayer.jsx          # Prayer card component
├── constants/
│   ├── cities.js           # List of Tunisian cities (EN + AR)
│   └── prayers.js          # Prayer config (name, key, image)
├── hooks/
│   ├── usePrayerTimes.js   # Fetches timings from API
│   └── useClock.js         # Live clock with setInterval
└── utils/
    └── getNextPrayer.js    # Calculates the next upcoming prayer
```

---

##  Getting Started

### Prerequisites
- Node.js `v16+`
- npm or yarn

### Installation

```bash
# Clone the repo
git clone https://github.com/akrembarboura/salati-app.git

# Navigate into the project
cd salati-app

# Install dependencies
npm install

# Start the development server
npm start
```

The app will run at `http://localhost:3000`

---

## 🌐 API Reference

This app uses the free **[Aladhan API](https://aladhan.com/prayer-times-api)**:

```
GET https://api.aladhan.com/v1/timingsByCity?city={city}&country=Tunisia&method=2
```

| Parameter | Value |
|-----------|-------|
| `city` | English city name (e.g. `Sousse`) |
| `country` | `Tunisia` |
| `method` | `2` — Islamic Society of North America |

---

##  Components

### `MainContent.jsx`
The root component. Handles:
- City selection state
- Composing hooks and utilities
- Rendering the full layout

### `Prayer.jsx`
A card component for each prayer. Accepts:

| Prop | Type | Description |
|------|------|-------------|
| `name` | string | Arabic prayer name |
| `time` | string | Prayer time (HH:mm) |
| `image` | string | Image asset path |
| `isNext` | boolean | Highlights the upcoming prayer in gold |

---

##  Custom Hooks

### `usePrayerTimes(city)`
Fetches prayer timings from the Aladhan API whenever the selected city changes. Returns `{ timings, isLoading, error }`.

### `useClock()`
Returns a live-updating date/time string, refreshed every second using `setInterval`.

---

##  Build for Production

```bash
npm run build
```

Output will be in the `/build` folder, ready to deploy.

---

##  Deployment

You can deploy this app for free on:

- **[Vercel](https://vercel.com)** — `vercel deploy`
- **[Netlify](https://netlify.com)** — drag & drop the `/build` folder
- **GitHub Pages** — use `gh-pages` package

---

##  Acknowledgements

- [Aladhan](https://aladhan.com) for the free prayer times API
- [MUI](https://mui.com) for the component library
- [Moment.js](https://momentjs.com) for date formatting

---

## 👤 Author

**Akrem Barboura**

- GitHub: [@akrembarboura](https://github.com/akrembarboura)

---

## 📄 License

This project is licensed under the **MIT License**.
