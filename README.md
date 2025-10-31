# ⚡ Codeforces Profile Visualizer

A **React-based frontend-only web app** that visualizes a user's **Codeforces profile** with interactive charts, stats, and contest insights — powered by **Chart.js**, **Framer Motion**, and the **Codeforces API**.

---

## 🚀 Features

✅ **Search any Codeforces handle** to fetch live data  
✅ **User Info Card** — rating, rank, max rating, contribution, organization, etc.  
✅ **Rating Graph** — visualizes rating over time using **Chart.js**  
✅ **Problem Tags Chart** — shows problem-solving distribution by tags  
✅ **Problem Statistics** — solved, attempted, and unsolved problem counts  
✅ **Recent Contests Activity** — recent participations and ranks  
✅ **Smooth Animations** using **Framer Motion**  
✅ **Fully Frontend (No Backend)** — all data fetched directly from the Codeforces API

---

## 🧩 Tech Stack

| Library / Tool | Purpose |
|-----------------|----------|
| **React** | Frontend UI framework |
| **Chart.js** | Core charting library |
| **react-chartjs-2** | React wrapper for Chart.js |
| **Framer Motion** | For smooth animations and transitions |
| **Codeforces API** | To fetch user profile, rating, and submission data |

---

## 📁 Project Structure

cf-viz/
│
├── src/
│ ├── Components/
│ │ ├── Navbar.jsx
│ │ ├── SearchBox.jsx
│ │ ├── UserInfo.jsx
│ │ ├── RatingGraph.jsx
│ │ ├── TagChart.jsx
│ │ ├── ProblemStats.jsx
│ │ ├── RecentContests.jsx
│ │
│ ├── App.jsx
│ ├── main.jsx
│ └── index.css
│
├── package.json
├── vite.config.js
└── README.md

---

## 📦 Installation

1. Clone the repository  
   ```bash
   git clone https://github.com/your-username/codeforces-visualizer.git

2. Navigate to the project directory
    ```bash
    cd cf-viz

3. Install dependencies
    ```bash
    npm install

4. Run the development server
    ```bash
    npm run dev

5. Open in browser
    http://localhost:5173

---

## ⚙️ Codeforces API Endpoints Used

| Data Type | Endpoint |
|------------|-----------|
| **User Info** | [`https://codeforces.com/api/user.info?handles={handle}`](https://codeforces.com/api/user.info?handles={handle}) |
| **Rating History** | [`https://codeforces.com/api/user.rating?handle={handle}`](https://codeforces.com/api/user.rating?handle={handle}) |
| **Submissions** | [`https://codeforces.com/api/user.status?handle={handle}`](https://codeforces.com/api/user.status?handle={handle}) |

---

## 🌈 Components Overview

| Component | Purpose |
|------------|----------|
| **Navbar** | Top navigation bar with branding |
| **SearchBox** | Lets user input their Codeforces handle |
| **UserInfo** | Displays user profile and stats |
| **RatingGraph** | Shows Codeforces rating graph |
| **TagChart** | Displays solved problems by tags |
| **ProblemStats** | Shows problem-solving statistics |
| **ContestActivity** | Lists recent contest activity |

---

## 💡 Future Improvements

- 🔍 **Add search suggestions or handle validation**
- 📊 **Add contest performance analytics**
- 🌓 **Add dark/light mode toggle**
- 💾 **Save favorite users locally using `localStorage`**

---

## 🧑‍💻 Author

**Lokesh Vaishnav**

