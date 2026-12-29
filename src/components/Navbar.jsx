import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import AdminLoginModal from './AdminLoginModal';
import { useNavigate, useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import styles from './Navbar.module.css';

export default function Navbar({ searchQuery, setSearchQuery, activeFilter, setActiveFilter, selectedCategory, setSelectedCategory }) {
  const { user, logout } = useAuth();
  const [showModal, setShowModal] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  async function handleLogout() {
    await logout();
    toast.success('Signed out.');
    navigate('/');
  }

  const filters = [
    { label: 'All', icon: 'apps' },
    { label: 'APK', icon: 'android' },
    { label: 'PC Game', icon: 'computer' },
  ];

  const categories = [
    { name: 'Action', icon: 'local_fire_department' },
    { name: 'RPG', icon: 'shield' },
    { name: 'Strategy', icon: 'account_tree' },
    { name: 'Racing', icon: 'sports_motorsports' },
    { name: 'Shooter', icon: 'my_location' },
    { name: 'Platformer', icon: 'steps' },
    { name: 'Sports', icon: 'sports_soccer' },
    { name: 'Puzzle', icon: 'extension' }
  ];

  return (
    <>
      <header className={styles.header}>
        {/* Top Bar */}
        <div className={styles.topBar}>
          {/* LEFT: Logo */}
          <div className={styles.topLeft}>
            <button className={styles.logo} onClick={() => navigate('/')} id="site-logo">
              <img src="/logo.jpg" alt="SteamHards On" className={styles.brandImage} />
              <span className={styles.logoText}>
                Steam<strong>Hards On</strong>
              </span>
            </button>
          </div>

          {/* CENTER: Search */}
          <div className={`${styles.searchBox} ${searchFocused ? styles.searchFocused : ''}`}>
            <span className="material-symbols-outlined">search</span>
            <input
              type="text"
              placeholder="Search games, APKs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              id="search-input"
            />
            {searchQuery && (
              <button className={styles.clearBtn} onClick={() => setSearchQuery('')}>
                <span className="material-symbols-outlined">close</span>
              </button>
            )}
          </div>

          {/* RIGHT: Actions */}
          <div className={styles.topRight}>
            {user ? (
              <div className={styles.adminGroup}>
                <button className={styles.iconBtn} onClick={() => navigate('/admin')} title="Admin Dashboard">
                  <span className="material-symbols-outlined">dashboard</span>
                </button>
                <button className={styles.iconBtn} onClick={handleLogout} title="Sign out">
                  <span className="material-symbols-outlined">logout</span>
                </button>
              </div>
            ) : (
              <button className={styles.iconBtn} onClick={() => setShowModal(true)} id="admin-login-btn" title="Admin Login">
                <span className="material-symbols-outlined">admin_panel_settings</span>
              </button>
            )}
            <button className={styles.iconBtn} title="Browse categories" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              <span className="material-symbols-outlined">category</span>
            </button>
            <button className={styles.mobileMenuBtn} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              <span className="material-symbols-outlined">{mobileMenuOpen ? 'close' : 'menu'}</span>
            </button>
          </div>
        </div>

        {/* Filter Bar (Only show on Home) */}
        {isHomePage && (
          <nav className={styles.filterBar}>
            <div className={styles.filterGroup}>
              {filters.map((f) => (
                <button
                  key={f.label}
                  id={`filter-${f.label.toLowerCase().replace(' ', '-')}`}
                  className={`${styles.filterBtn} ${activeFilter === f.label ? styles.filterActive : ''}`}
                  onClick={() => setActiveFilter(f.label)}
                >
                  <span className="material-symbols-outlined">{f.icon}</span>
                  {f.label}
                </button>
              ))}
            </div>
            <div className={styles.filterRight}>
              <span className={styles.tagline}>
                Free downloads • No registration required
              </span>
            </div>
          </nav>
        )}

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className={styles.mobileMenu}>
            <div className={styles.mobileSearch}>
              <span className="material-symbols-outlined">search</span>
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            {isHomePage && (
              <div className={styles.mobileFiltersGrid}>
                {filters.map((f) => (
                  <button
                    key={f.label}
                    className={`${styles.mobileFilterBtn} ${activeFilter === f.label ? styles.filterActive : ''}`}
                    onClick={() => { setActiveFilter(f.label); setMobileMenuOpen(false); }}
                  >
                    <span className="material-symbols-outlined">{f.icon}</span>
                    {f.label}
                  </button>
                ))}
              </div>
            )}
            
            {isHomePage && (
              <div className={styles.mobileCategoriesWrap}>
                <div className={styles.mobileMenuLabel}>Categories</div>
                <div className={styles.mobileFiltersGrid}>
                  {categories.map((c) => (
                    <button
                      key={c.name}
                      className={`${styles.mobileFilterBtn} ${selectedCategory === c.name ? styles.filterActive : ''}`}
                      onClick={() => { setSelectedCategory(selectedCategory === c.name ? null : c.name); setMobileMenuOpen(false); }}
                    >
                      <span className="material-symbols-outlined">{c.icon}</span>
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </header>

      {showModal && <AdminLoginModal onClose={() => setShowModal(false)} />}
    </>
  );
}
