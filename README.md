<div align="center">
  <h1>🚀 Steam Hards On</h1>
  
  <p><strong>A Premium, High-Performance Web Platform for PC Games & Android APKs</strong></p>

  [![Live Demo](https://img.shields.io/badge/Live_Demo-View_Site-brightgreen.svg?style=for-the-badge&logo=vercel)](https://steam-hards-on.vercel.app/)
  [![React](https://img.shields.io/badge/React-18.x-61DAFB?style=for-the-badge&logo=react&logoColor=black)]()
  [![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?style=for-the-badge&logo=vite&logoColor=white)]()
  [![Firebase](https://img.shields.io/badge/Firebase-Backend-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)]()

</div>

<hr />

## 📖 Overview

**Steam Hards On** is a state-of-the-art web application designed to serve as an ultimate destination for downloading PC games and Android APKs. Engineered with modern web development practices, it features a highly polished "glassmorphic" user interface, seamless animations, and a responsive layout that adapts flawlessly to any screen size.

The platform includes robust search and filtering capabilities, allowing users to effortlessly navigate extensive libraries. Additionally, it features a secure, hidden administrator dashboard for content management.

## ✨ Key Features

- **🎨 Premium UI/UX Design:** Built with advanced glassmorphism techniques (`backdrop-filter`), vibrant neon gradients, and dynamic floating card components.
- **📱 Fully Responsive:** A fluid grid system and collapsible sidebar ensure a native-like experience across desktop, tablet, and mobile devices.
- **🔍 Advanced Search & Filtering:** Real-time search functionality and category filtering (Action, RPG, Strategy, etc.) to quickly find specific games or APKs.
- **🔐 Secure Admin Dashboard:** A protected login portal featuring animated focus states, allowing administrators to manage uploads and metadata securely.
- **⚡ Blazing Fast Performance:** Powered by Vite and React, ensuring instant page loads and seamless client-side routing.
- **🗄️ Firebase Integration:** Handles backend authentication and database operations seamlessly.

## 🛠️ Technology Stack

- **Frontend Framework:** React.js (v18+)
- **Build Tool:** Vite
- **Styling:** Vanilla CSS Modules (Scoped, high-performance styling)
- **Routing:** React Router DOM
- **Backend/Auth:** Firebase (Authentication, Firestore)
- **Deployment:** Vercel

## 📂 Project Structure

```text
├── public/                 # Static assets (images, icons)
├── src/
│   ├── assets/             # Project-specific local assets
│   ├── components/         # Reusable UI components (Navbar, GameCard, Modals)
│   ├── context/            # React Context providers (AuthContext)
│   ├── pages/              # Route components (Home, GameDetail, Admin)
│   ├── utils/              # Helper functions and mock data
│   ├── App.jsx             # Main application router
│   ├── firebase.js         # Firebase initialization and config
│   ├── index.css           # Global CSS variables and base styles
│   └── main.jsx            # React application entry point
├── index.html              # HTML template
├── package.json            # Project dependencies and scripts
└── vite.config.js          # Vite configuration
```

## 🚀 Getting Started

Follow these instructions to set up the project locally on your machine.

### Prerequisites

- **Node.js:** Ensure you have Node.js installed (v16.0.0 or higher recommended).
- **Git:** Version control system.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/aaweshdas/Steam-Hards-On.git
   cd Steam-Hards-On
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```
   *or if you use yarn:*
   ```bash
   yarn install
   ```

3. **Environment Variables:**
   Create a `.env` file in the root directory and add your Firebase configuration:
   ```env
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **View the application:**
   Open your browser and navigate to `http://localhost:5173`.

## 🌐 Deployment

This project is optimized for deployment on [Vercel](https://vercel.com).

1. Push your code to your GitHub repository.
2. Log in to Vercel and click **Add New Project**.
3. Import the `Steam-Hards-On` repository.
4. Add your `.env` variables in the Vercel Environment Variables settings.
5. Click **Deploy**. Vercel will automatically build and deploy your React + Vite app.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! 
Feel free to check the [issues page](https://github.com/aaweshdas/Steam-Hards-On/issues) if you want to contribute.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
