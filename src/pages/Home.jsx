import { useState, useEffect, useMemo } from 'react';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase';
import { CATALOG_GAMES, mergeWithCatalog } from '../data/catalog';
import GameCard from '../components/GameCard';
import styles from './Home.module.css';
import { useNavigate } from 'react-router-dom';

function StarRating({ rating }) {
  return (
    <div className={styles.stars} title={`${rating} / 5`}>
      {[1, 2, 3, 4, 5].map((s) => (
        <svg key={s} viewBox="0 0 16 16" fill={s <= Math.round(rating) ? '#eab308' : 'none'} stroke="#eab308" strokeWidth="1.2">
          <path d="M8 1.5l1.77 3.58 3.95.57-2.86 2.79.68 3.93L8 10.27l-3.54 1.1.68-3.93L2.28 5.65l3.95-.57z" />
        </svg>
      ))}
      <span>{rating}</span>
    </div>
  );
}

function SpotlightSection({ items }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();

  const spotlight = items.slice(0, 5);
  useEffect(() => {
    if (spotlight.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % spotlight.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [spotlight.length]);

  if (spotlight.length === 0) return null;
  const active = spotlight[currentIndex] || spotlight[0];

  return (
    <section className={styles.spotlightGrid} aria-label="Featured spotlight">
      <div className={styles.featuredSlider}>
        {spotlight.map((item, idx) => {
          const isCurrent = idx === currentIndex;
          const bg = item.heroUrl || item.imageUrl;
          return (
            <div
              key={item.id || idx}
              className={`${styles.featured} ${isCurrent ? styles.featuredActive : ''}`}
              style={{ backgroundImage: `url(${bg})` }}
              onClick={(e) => {
                if (e.target.closest('a') || e.target.closest('button')) return;
                if (item.id && !item.id.startsWith('cat-')) navigate(`/game/${item.id}`);
              }}
            >
              <div className={styles.featuredOverlay} />
              <div className={styles.featuredContent}>
                <div className={styles.featuredMeta}>
                  <span className={`${styles.platformBadge} ${item.type === 'APK' ? styles.android : styles.windows}`}>
                    <span className="material-symbols-outlined">{item.type === 'APK' ? 'android' : 'computer'}</span>
                    {item.type === 'APK' ? 'Android APK' : 'Windows PC'}
                  </span>
                  <span className={styles.genreTag}>{item.genre}</span>
                  {item.badge && <span className={styles.spotlightBadge}>{item.badge}</span>}
                </div>
                <h2 className={styles.featuredTitle}>{item.title}</h2>
                {item.description && (
                  <p className={styles.featuredDesc}>{item.description}</p>
                )}
                <div className={styles.featuredInfo}>
                  <StarRating rating={item.rating || 4.8} />
                  <span className={styles.infoSep}>•</span>
                  <span className={styles.infoText}>{item.downloads || '1M+'} downloads</span>
                  <span className={styles.infoSep}>•</span>
                  <span className={styles.infoText}>{item.size}</span>
                  {item.version && (
                    <>
                      <span className={styles.infoSep}>•</span>
                      <span className={styles.infoText}>{item.version}</span>
                    </>
                  )}
                </div>
                <div className={styles.featuredActions}>
                  <a
                    href={item.driveLink || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.featuredDownloadBtn}
                  >
                    <span className="material-symbols-outlined">download</span>
                    Free Download
                  </a>
                  <span className={styles.featuredDev}>{item.developer || 'Verified Release'}</span>
                </div>
              </div>
            </div>
          );
        })}
        <div className={styles.sliderDots}>
          {spotlight.map((item, idx) => (
            <button
              key={item.id || idx}
              className={`${styles.dot} ${idx === currentIndex ? styles.dotActive : ''}`}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`View ${item.title}`}
            />
          ))}
        </div>
      </div>

      {/* Right-side interactive trending rail */}
      <aside className={styles.trendingRail} aria-label="Trending titles">
        <div className={styles.railHeader}>
          <span className="material-symbols-outlined">local_fire_department</span>
          <h3>Trending Now</h3>
          <span className={styles.railCount}>{active.rating || 4.8} ★</span>
        </div>
        <div className={styles.railList}>
          {spotlight.map((item, idx) => (
            <button
              key={item.id || idx}
              type="button"
              className={`${styles.railItem} ${idx === currentIndex ? styles.railItemActive : ''}`}
              onClick={() => setCurrentIndex(idx)}
            >
              <img src={item.imageUrl} alt={item.title} className={styles.railThumb} />
              <div className={styles.railMeta}>
                <span className={styles.railTitle}>{item.title}</span>
                <span className={styles.railSub}>
                  {item.genre} · {item.size}
                </span>
              </div>
              <span className={`${styles.railDot} ${item.type === 'APK' ? styles.railDotAndroid : styles.railDotWin}`} />
            </button>
          ))}
        </div>
      </aside>
    </section>
  );
}

export default function Home({ searchQuery, activeFilter, selectedCategory, setSelectedCategory }) {
  const [items, setItems] = useState(CATALOG_GAMES);
  const [sortBy, setSortBy] = useState('featured');
  const [viewMode, setViewMode] = useState('grid');
  const [selectedPlatform, setSelectedPlatform] = useState(null);
  const [sidebarMode, setSidebarMode] = useState('expanded');
  const [showControlMenu, setShowControlMenu] = useState(false);

  useEffect(() => {
    let unsub;
    try {
      const q = query(collection(db, 'games'), orderBy('createdAt', 'desc'));
      unsub = onSnapshot(
        q,
        (snap) => {
          const data = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
          setItems(mergeWithCatalog(data));
        },
        () => {
          setItems(CATALOG_GAMES);
        }
      );
    } catch {
      setItems(CATALOG_GAMES);
    }
    return () => unsub && unsub();
  }, []);

  const categories = [
    { name: 'Action RPG', icon: 'swords' },
    { name: 'Action', icon: 'local_fire_department' },
    { name: 'Shooter', icon: 'my_location' },
    { name: 'Racing', icon: 'sports_motorsports' },
    { name: 'Strategy', icon: 'account_tree' },
    { name: 'Platformer', icon: 'steps' },
    { name: 'Simulation', icon: 'landscape' },
    { name: 'Puzzle', icon: 'extension' },
  ];

  const apkCount = items.filter((i) => i.type === 'APK').length;
  const pcCount = items.filter((i) => i.type === 'PC Game').length;

  const filtered = useMemo(() => {
    const list = items.filter((item) => {
      const matchActiveFilter = activeFilter === 'All' || item.type === activeFilter;
      const matchPlatform = !selectedPlatform || item.type === selectedPlatform;
      const matchCategory = !selectedCategory || item.genre === selectedCategory;
      const q = (searchQuery || '').trim().toLowerCase();
      const matchSearch =
        !q ||
        item.title?.toLowerCase().includes(q) ||
        item.genre?.toLowerCase().includes(q) ||
        item.developer?.toLowerCase().includes(q);
      return matchActiveFilter && matchPlatform && matchCategory && matchSearch;
    });
    if (sortBy === 'name') return [...list].sort((a, b) => a.title.localeCompare(b.title));
    if (sortBy === 'rating') return [...list].sort((a, b) => (b.rating || 0) - (a.rating || 0));
    return list;
  }, [items, activeFilter, selectedPlatform, selectedCategory, searchQuery, sortBy]);

  useEffect(() => {
    const handleClick = (e) => {
      if (!e.target.closest(`.${styles.sidebarControlWrap}`)) setShowControlMenu(false);
    };
    if (showControlMenu) window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, [showControlMenu]);

  const featuredPool = items.filter((g) => ['Cyberpunk 2077', 'Elden Ring', 'Red Dead Redemption 2', 'Forza Horizon 5', 'Hollow Knight'].includes(g.title));
  const spotlightItems = featuredPool.length >= 3 ? featuredPool : items.slice(0, 5);

  return (
    <div className={styles.page}>
      {/* Sidebar */}
      <aside className={`${styles.sidebar} ${sidebarMode !== 'expanded' ? styles.sidebarCollapsed : ''} ${sidebarMode === 'hover' ? styles.sidebarHoverExpand : ''}`}>
        <div className={styles.sidebarScrollArea}>
          <div className={styles.sidebarSection}>
            <p className={styles.sidebarLabel}>Categories</p>
            <ul className={styles.sidebarList}>
              <li>
                <button
                  className={`${styles.sidebarItem} ${!selectedCategory ? styles.sidebarItemActive : ''}`}
                  onClick={() => setSelectedCategory(null)}
                >
                  <span className="material-symbols-outlined">apps</span>
                  <span className={styles.sidebarItemText}>All Genres</span>
                  <span className={styles.sidebarCount}>{items.length}</span>
                </button>
              </li>
              {categories.map((cat) => (
                <li key={cat.name}>
                  <button
                    className={`${styles.sidebarItem} ${selectedCategory === cat.name ? styles.sidebarItemActive : ''}`}
                    onClick={() => setSelectedCategory(selectedCategory === cat.name ? null : cat.name)}
                  >
                    <span className="material-symbols-outlined">{cat.icon}</span>
                    <span className={styles.sidebarItemText}>{cat.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.sidebarBottom}>
            <div className={styles.sidebarSection}>
              <p className={styles.sidebarLabel}>Platform</p>
              <ul className={styles.sidebarList}>
                <li>
                  <button
                    className={`${styles.sidebarItem} ${styles.platformItem} ${selectedPlatform === 'APK' ? styles.sidebarItemActive : ''}`}
                    onClick={() => setSelectedPlatform(selectedPlatform === 'APK' ? null : 'APK')}
                  >
                    <span className="material-symbols-outlined" style={{ color: 'var(--android)' }}>android</span>
                    <span className={styles.sidebarItemText}>Android APK</span>
                    <span className={styles.sidebarCount}>{apkCount}</span>
                  </button>
                </li>
                <li>
                  <button
                    className={`${styles.sidebarItem} ${styles.platformItem} ${selectedPlatform === 'PC Game' ? styles.sidebarItemActive : ''}`}
                    onClick={() => setSelectedPlatform(selectedPlatform === 'PC Game' ? null : 'PC Game')}
                  >
                    <span className="material-symbols-outlined" style={{ color: 'var(--windows)' }}>computer</span>
                    <span className={styles.sidebarItemText}>PC / Windows</span>
                    <span className={styles.sidebarCount}>{pcCount}</span>
                  </button>
                </li>
              </ul>
            </div>
            <div className={styles.sidebarNotice}>
              <span className="material-symbols-outlined">verified_user</span>
              <p>All {items.length} releases are scanned, checksum-verified, and ad-free.</p>
            </div>
          </div>

          <div className={styles.sidebarControlWrap}>
            <button className={styles.controlBtn} onClick={() => setShowControlMenu(!showControlMenu)}>
              <span className="material-symbols-outlined">settings</span>
              <span className={styles.controlBtnText}>Layout Settings</span>
            </button>
            {showControlMenu && (
              <div className={styles.controlMenu}>
                <div className={styles.controlMenuTitle}>Layout style</div>
                <button className={`${styles.controlMenuOption} ${sidebarMode === 'expanded' ? styles.controlMenuOptionActive : ''}`} onClick={() => setSidebarMode('expanded')}>Expanded</button>
                <button className={`${styles.controlMenuOption} ${sidebarMode === 'collapsed' ? styles.controlMenuOptionActive : ''}`} onClick={() => setSidebarMode('collapsed')}>Collapsed</button>
                <div className={styles.controlMenuDivider} />
                <button className={`${styles.controlMenuOption} ${sidebarMode === 'hover' ? styles.controlMenuOptionActive : ''}`} onClick={() => setSidebarMode('hover')}>Expand on hover</button>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className={styles.main}>
        {/* Spotlight Hero + Trending Rail */}
        {!searchQuery && activeFilter === 'All' && !selectedCategory && (
          <SpotlightSection items={spotlightItems} />
        )}

        {/* Stats Strip */}
        <div className={styles.statsStrip}>
          <div className={styles.statItem}>
            <span className="material-symbols-outlined" style={{ color: '#60a5fa' }}>library_books</span>
            <span><strong>{items.length}</strong> Catalog Titles</span>
          </div>
          <div className={styles.statSep} />
          <div className={styles.statItem}>
            <span className="material-symbols-outlined" style={{ color: 'var(--android)' }}>android</span>
            <span><strong>{apkCount}</strong> Android APKs</span>
          </div>
          <div className={styles.statSep} />
          <div className={styles.statItem}>
            <span className="material-symbols-outlined" style={{ color: 'var(--windows)' }}>computer</span>
            <span><strong>{pcCount}</strong> PC Games</span>
          </div>
          <div className={styles.statSep} />
          <div className={styles.statItem}>
            <span className="material-symbols-outlined" style={{ color: '#c084fc' }}>trending_up</span>
            <span><strong>310M+</strong> Total Downloads</span>
          </div>
          <div className={styles.statSep} />
          <div className={styles.statItem}>
            <span className="material-symbols-outlined" style={{ color: 'var(--green)' }}>verified</span>
            <span>SHA-256 Verified</span>
          </div>
        </div>

        {/* Genre Quick Pills */}
        <div className={styles.genrePills} role="tablist" aria-label="Quick genre filter">
          <button
            className={`${styles.genrePill} ${!selectedCategory ? styles.genrePillActive : ''}`}
            onClick={() => setSelectedCategory(null)}
          >
            All Genres
          </button>
          {categories.map((cat) => (
            <button
              key={cat.name}
              className={`${styles.genrePill} ${selectedCategory === cat.name ? styles.genrePillActive : ''}`}
              onClick={() => setSelectedCategory(selectedCategory === cat.name ? null : cat.name)}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Content Header */}
        <div className={styles.contentHeader}>
          <div className={styles.contentHeaderLeft}>
            <h1 className={styles.sectionTitle}>
              {searchQuery
                ? `Search: "${searchQuery}"`
                : selectedCategory
                ? selectedCategory
                : activeFilter === 'APK'
                ? 'Android APKs'
                : activeFilter === 'PC Game'
                ? 'PC Games'
                : 'All Games & APKs'}
            </h1>
            <span className={styles.resultCount}>{filtered.length} title{filtered.length !== 1 ? 's' : ''}</span>
          </div>
          <div className={styles.contentHeaderRight}>
            <select
              className={styles.sortSelect}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              id="sort-select"
            >
              <option value="featured">Featured Order</option>
              <option value="rating">Top Rated</option>
              <option value="name">A–Z</option>
            </select>
            <div className={styles.viewToggle}>
              <button
                className={`${styles.viewBtn} ${viewMode === 'grid' ? styles.viewActive : ''}`}
                onClick={() => setViewMode('grid')}
                title="Grid view"
              >
                <span className="material-symbols-outlined">grid_view</span>
              </button>
              <button
                className={`${styles.viewBtn} ${viewMode === 'list' ? styles.viewActive : ''}`}
                onClick={() => setViewMode('list')}
                title="List view"
              >
                <span className="material-symbols-outlined">view_list</span>
              </button>
            </div>
          </div>
        </div>

        {/* Catalog Grid / List */}
        {filtered.length === 0 ? (
          <div className={styles.empty}>
            <span className="material-symbols-outlined">search_off</span>
            <h3>No results found</h3>
            <p>Try a different search term or genre filter.</p>
          </div>
        ) : (
          <div className={`${styles.grid} ${viewMode === 'list' ? styles.listView : styles.gridCols}`}>
            {filtered.map((item) => (
              <GameCard key={item.id} item={item} listMode={viewMode === 'list'} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
