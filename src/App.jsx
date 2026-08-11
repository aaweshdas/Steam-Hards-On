import { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Admin from './pages/Admin';
import GameDetail from './pages/GameDetail';

function ProtectedRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/" replace />;
}

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState(null);

  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: 'rgba(18, 33, 49, 0.95)',
            color: '#d4e4fa',
            border: '1px solid rgba(0, 240, 255, 0.2)',
            backdropFilter: 'blur(10px)',
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.875rem',
          },
          success: { iconTheme: { primary: '#00f0ff', secondary: '#002022' } },
          error: { iconTheme: { primary: '#ff6b6b', secondary: '#fff' } },
        }}
      />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Navbar
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                activeFilter={activeFilter}
                setActiveFilter={setActiveFilter}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
              />
              <Home 
                searchQuery={searchQuery} 
                activeFilter={activeFilter} 
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
              />
            </>
          }
        />
        <Route
          path="/game/:id"
          element={
            <>
              <Navbar
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                activeFilter={activeFilter}
                setActiveFilter={setActiveFilter}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
              />
              <GameDetail />
            </>
          }
        />
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <Admin />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
