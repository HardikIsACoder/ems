# EventoEMS - Professional Event Management System

EventoEMS is a robust full-stack web application built using the MERN stack (MongoDB, Express, React, Node.js). It digitizes the entire event lifecycle, allowing organizers to create and manage events while providing attendees with a seamless experience for discovery and ticket booking.

---

## 🚀 Key Features

### 👤 User Authentication & Profile
- **Secure Authentication:** JWT-based login with HTTP-only cookies and `bcryptjs` password hashing.
- **Professional Dashboard:** A newly redesigned user profile hub showing personal details and quick actions.
- **Dynamic Wallet:** Dedicated section for users to manage and view their purchased tickets.

### 📅 Advanced Event Management
- **Smart Creation:** Host events with titles, descriptions, locations, and promotional images.
- **Image Intelligence:** Automatic high-quality stock photo fallback for events without uploaded images.
- **Secure Cascade Deletion:** Custom-built confirmation modals. Deleting an event automatically removes all associated tickets to maintain data integrity.
- **Advanced Search:** Integrated filtering by title, description, or organizer.

### 🔔 Real-Time Interaction
- **Live Notifications:** Background polling alerts users with a toast notification when new events are added by others.
- **Interactive Engagement:** Social features like "Like" functionality and social media sharing.

### 🎨 Premium UI/UX
- **Global Theme Toggle:** Switch between Light and Dark modes seamlessly via the navigation bar.
- **Modern Hero Section:** Dynamic gradient banners replacing static graphics for a fresh look.
- **Responsive & Accessible:** Fully optimized for mobile and desktop using Tailwind CSS.

---

## 🛠️ Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React.js (Vite), Tailwind CSS, React Router, Context API |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB (Mongoose ODM) |
| **Auth** | JSON Web Tokens (JWT), BcryptJS |
| **Storage** | Multer (Local disk storage for uploads) |

---

## 📂 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) installed
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) or a local MongoDB instance

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd Event-Management-System-main
   ```

2. **Backend Setup:**
   ```bash
   cd api
   npm install
   ```
   Create a `.env` file in the `api` folder:
   ```env
   MONGO_URL=your_mongodb_connection_string
   PORT=4000
   ```

3. **Frontend Setup:**
   ```bash
   cd ../client
   npm install
   ```

### Running the Application

Open two terminals:

**Terminal 1 (Backend):**
```bash
cd api
npm start # or nodemon start
```

**Terminal 2 (Frontend):**
```bash
cd client
npm run dev
```

The application will be available at `http://localhost:5173`.

---

## 📄 License
This project is developed for educational purposes as part of a final year group project.
