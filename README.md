# CareerHub – Job Board Platform

A modern, responsive job board application built with **React, Redux Toolkit, and Tailwind CSS**. CareerHub helps job seekers discover opportunities, search and filter job listings, and save their favorite jobs for later.

<p align="center">
  <a href="https://career-hub-gules-gamma.vercel.app">
    <strong>🌐 View Live Demo</strong>
  </a>
  &nbsp; | &nbsp;
  <a href="https://github.com/Priyanka-Mandal12/CareerHub">
    <strong>📂 GitHub Repository</strong>
  </a>
</p>

---

## 🚀 Live Demo

**Live Website:** https://career-hub-gules-gamma.vercel.app

**GitHub Repository:** https://github.com/Priyanka-Mandal12/CareerHub

---

## 📌 About the Project

CareerHub is a frontend job board application designed to provide a simple and intuitive job-search experience.

Users can explore job opportunities, search for specific positions, filter listings based on company and location, sort jobs, and bookmark interesting opportunities.

The application uses Redux Toolkit for centralized state management and localStorage to persist bookmarked jobs across page refreshes.

---

## ✨ Features

- **Job Listings:** Browse 20 sample job opportunities.
- **Search Functionality:** Search jobs using relevant keywords.
- **Company Filter:** Filter job listings by company.
- **Location Filter:** Find opportunities based on location.
- **Sorting:** Sort jobs by posting date and salary.
- **Pagination:** Navigate through job listings efficiently.
- **Bookmark Jobs:** Save and remove favorite job listings.
- **Saved Jobs Page:** View all bookmarked opportunities in one place.
- **Persistent Storage:** Bookmarks remain saved after refreshing the browser.
- **Responsive Design:** User-friendly interface across different screen sizes.
- **Navigation:** Navigate between the Home and Saved Jobs pages.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React | Building the user interface |
| Vite | Development server and build tool |
| Redux Toolkit | Global state management |
| React Redux | Connecting React with Redux |
| React Router DOM | Client-side routing |
| Tailwind CSS | Styling and responsive layouts |
| Lucide React | Icons |
| JavaScript (ES6+) | Application logic |
| HTML5 | Application structure |
| CSS3 | Custom styling |
| localStorage | Persisting bookmarked jobs |
| ESLint | Code quality and linting |
| Vercel | Deployment and hosting |
| Git & GitHub | Version control and source code hosting |

---

## 📁 Project Structure

```text
CareerHub/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── jobs/
│   │   │   ├── FilterPanel.jsx
│   │   │   ├── JobCard.jsx
│   │   │   ├── JobList.jsx
│   │   │   ├── Pagination.jsx
│   │   │   └── SearchBar.jsx
│   │   │
│   │   └── layout/
│   │       └── Navbar.jsx
│   │
│   ├── data/
│   │   └── jobs.json
│   │
│   ├── pages/
│   │   ├── Bookmarks.jsx
│   │   └── Home.jsx
│   │
│   ├── redux/
│   │   ├── slices/
│   │   │   ├── bookmarksSlice.js
│   │   │   └── jobsSlice.js
│   │   └── store.js
│   │
│   ├── routes/
│   │   └── AppRoutes.jsx
│   │
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

---

## ⚙️ Getting Started

Follow these instructions to run CareerHub locally.

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/)
- npm (comes with Node.js)
- [Git](https://git-scm.com/)

### 1. Clone the Repository

```bash
git clone https://github.com/Priyanka-Mandal12/CareerHub.git
```

### 2. Navigate to the Project Directory

```bash
cd CareerHub
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal to view the application.

---

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the application for production |
| `npm run lint` | Runs ESLint to check code quality |
| `npm run preview` | Previews the production build locally |

---

## 💡 What I Learned

While developing CareerHub, I gained practical experience with:

- Building reusable components using React.
- Managing application-wide state using Redux Toolkit.
- Implementing search, filtering, sorting, and pagination.
- Working with React Router for page navigation.
- Persisting application data using localStorage.
- Structuring a React application into reusable modules.
- Using Git and GitHub for version control.
- Deploying a frontend application using Vercel.

---

## 🔮 Future Improvements

Potential enhancements for future versions include:

- User authentication and profile management.
- Backend integration and database storage.
- Real-time job listings through an API.
- Advanced filtering options.
- Job application functionality.
- Admin dashboard for managing job postings.

---

## 👩‍💻 Author

**Priyanka Mandal**

- GitHub: [@Priyanka-Mandal12](https://github.com/Priyanka-Mandal12)
- Project Repository: [CareerHub](https://github.com/Priyanka-Mandal12/CareerHub)
- Live Demo: [CareerHub Website](https://career-hub-gules-gamma.vercel.app)

---

<p align="center">
  <strong>⭐ If you like this project, consider giving it a star on GitHub!</strong>
</p>
