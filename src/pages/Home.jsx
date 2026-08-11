import { useState, useEffect, useRef } from 'react';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase';
import GameCard from '../components/GameCard';
import styles from './Home.module.css';
import { useNavigate } from 'react-router-dom';

const DEMO_ITEMS = [
  {
    id: 'demo-1', title: 'Neon Drift: Cyber City', type: 'APK',
    genre: 'Racing', badge: 'Modded', size: '1.2 GB', version: 'v2.4',
    rating: 4.5, downloads: '2.1M',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCFfNzrTpCexJ6K0p8CLDnUPh0qLyT3tw7KfaWKeJgeqLABr45i_MttIWW03HkaAMY51Yb5BwW8KPs7o-dLywKvJEGPeSQi4K13so3cjQem3MwmcPBKnTs-2aG9sfP_0OeNvlx76D_wTwodGNQBo-zjFrlB7lAboIHqFJDTC1060zUBpVLpR0mbr8cX4wuvfJhn5PHJ75DkKK_adr4lYRvxT9A4fqU2AnX27WkvUsWDMkH4eJwkZMPbSm7UXAT6lu4uG_WgxCdzyDzZ',
    driveLink: '#',
  },
  {
    id: 'demo-2', title: 'Aetheria: Legends', type: 'APK',
    genre: 'RPG', badge: 'Premium', size: '3.8 GB', version: 'v1.0',
    rating: 4.8, downloads: '950K',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQB2Rr4wzQYQwx3tlEeddfxN5DDqZbo16uUIWop8WyVQUgaZBduQQ7DGX5TZcAI0c_cC4iGQoGho71-wslsadD3q01s97xuIG2fKzBQs-vt146FkNAktHDVfSl2ZK8pZtIfVbEV9m1ZLIJ2u1EU_ZCEnMEHv3pUr-u0D8fhTfdme19Ar-Z6rvOrz-qcqgYolm_CqpYoosbmUwn5FpJbnndfNesxdNz2DPjQv53ECm4bHXzTFZAWI0mdsO16OGKzvFwt4Gx3qr9POgw',
    driveLink: '#',
  },
  {
    id: 'demo-3', title: 'Extraction Point', type: 'PC Game',
    genre: 'Shooter', badge: null, size: '28 GB', version: 'v3.1',
    rating: 4.3, downloads: '450K',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBfv63Ph6xs-RkfCAdUSa8_cG2pn_ZxIWaeBfGS1_CTrCnrYHc3B6xSS5-7GA6SUriklAOmtHno7Y6wf0q7qbY__sEHxqP1rvmJp-HgdYi0dxHaU9BId97HFnVpBVmAkwOnHyCXtTb2POXzks39bNBdqr6EPPGNxWg-aI0mGmmDkBt0BWcbmykcxlNo_FLXjWTWvtehic8h0hp4TRNmfBrMEq59sG8EZtcRbD1fEWArtiqTrv_LwrZL4EYGq-L3gtn97F5a1jWoDq3Y',
    driveLink: '#',
  },
  {
    id: 'demo-4', title: 'Stellar Dominion', type: 'PC Game',
    genre: 'Strategy', badge: 'Update 3.0', size: '15 GB', version: 'v3.0',
    rating: 4.6, downloads: '780K',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDwG0i_93uQ0rtYEGeM88W4EXwLJAufzfa9aeZGumrePqq_x4he9IKjOgMVYTHiEh9JdfoRa-sBsLi-F1ARjVLnQetSUbpDXBB2DVlOo_DqUWYXcw6IFpxLyTe7y5NWrET5_YzQwTrVknL723Nt27e-EW5YGKzWck3F-v-NGI6mIMKWJTcY5sEWIvfLjDg1XBI7x-baH7gGGCH5Bf9dwpAw3IfBq3OTgyQnCUE8YhTTIlTusm22Z4kKXt0tR3f51cUWLasIFcva0K8o',
    driveLink: '#',
  },
  {
    id: 'demo-5', title: 'Shadow Strike', type: 'APK',
    genre: 'Action', badge: 'New', size: '620 MB', version: 'v1.2',
    rating: 4.2, downloads: '1.4M',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBfv63Ph6xs-RkfCAdUSa8_cG2pn_ZxIWaeBfGS1_CTrCnrYHc3B6xSS5-7GA6SUriklAOmtHno7Y6wf0q7qbY__sEHxqP1rvmJp-HgdYi0dxHaU9BId97HFnVpBVmAkwOnHyCXtTb2POXzks39bNBdqr6EPPGNxWg-aI0mGmmDkBt0BWcbmykcxlNo_FLXjWTWvtehic8h0hp4TRNmfBrMEq59sG8EZtcRbD1fEWArtiqTrv_LwrZL4EYGq-L3gtn97F5a1jWoDq3Y',
    driveLink: '#',
  },
  {
    id: 'demo-6', title: 'Galaxy Wars Online', type: 'PC Game',
    genre: 'Strategy', badge: null, size: '42 GB', version: 'v5.3',
    rating: 4.7, downloads: '3.2M',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDwG0i_93uQ0rtYEGeM88W4EXwLJAufzfa9aeZGumrePqq_x4he9IKjOgMVYTHiEh9JdfoRa-sBsLi-F1ARjVLnQetSUbpDXBB2DVlOo_DqUWYXcw6IFpxLyTe7y5NWrET5_YzQwTrVknL723Nt27e-EW5YGKzWck3F-v-NGI6mIMKWJTcY5sEWIvfLjDg1XBI7x-baH7gGGCH5Bf9dwpAw3IfBq3OTgyQnCUE8YhTTIlTusm22Z4kKXt0tR3f51cUWLasIFcva0K8o',
    driveLink: '#',
  },
  {
    id: 'demo-7', title: 'Pixel Quest Pro', type: 'APK',
    genre: 'Platformer', badge: 'Free', size: '210 MB', version: 'v2.0',
    rating: 4.0, downloads: '5.6M',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCFfNzrTpCexJ6K0p8CLDnUPh0qLyT3tw7KfaWKeJgeqLABr45i_MttIWW03HkaAMY51Yb5BwW8KPs7o-dLywKvJEGPeSQi4K13so3cjQem3MwmcPBKnTs-2aG9sfP_0OeNvlx76D_wTwodGNQBo-zjFrlB7lAboIHqFJDTC1060zUBpVLpR0mbr8cX4wuvfJhn5PHJ75DkKK_adr4lYRvxT9A4fqU2AnX27WkvUsWDMkH4eJwkZMPbSm7UXAT6lu4uG_WgxCdzyDzZ',
    driveLink: '#',
  },
  {
    id: 'demo-8', title: 'Dark Realm RPG', type: 'PC Game',
    genre: 'RPG', badge: 'Editor Pick', size: '35 GB', version: 'v2.1',
    rating: 4.9, downloads: '1.8M',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQB2Rr4wzQYQwx3tlEeddfxN5DDqZbo16uUIWop8WyVQUgaZBduQQ7DGX5TZcAI0c_cC4iGQoGho71-wslsadD3q01s97xuIG2fKzBQs-vt146FkNAktHDVfSl2ZK8pZtIfVbEV9m1ZLIJ2u1EU_ZCEnMEHv3pUr-u0D8fhTfdme19Ar-Z6rvOrz-qcqgYolm_CqpYoosbmUwn5FpJbnndfNesxdNz2DPjQv53ECm4bHXzTFZAWI0mdsO16OGKzvFwt4Gx3qr9POgw',
    driveLink: '#',
  },
];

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

function FeaturedBanner({ items }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    if (!items || items.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % items.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [items]);

  if (!items || items.length === 0) return null;

  return (
    <div className={styles.featuredSlider}>
      {items.map((item, idx) => (
        <div 
          key={item.id || idx}
          className={`${styles.featured} ${idx === currentIndex ? styles.featuredActive : ''}`} 
          style={{ backgroundImage: `url(${item.imageUrl})`, cursor: 'pointer' }}
          onClick={(e) => {
            if (e.target.closest('a') || e.target.closest('button')) return;
            if (item.id.startsWith('demo-')) return; // Option to handle demo items differently
            navigate(`/game/${item.id}`);
          }}
        >
          <div className={styles.featuredOverlay} />
          <div className={styles.featuredContent}>
            <div className={styles.featuredMeta}>
              <span className={`${styles.platformBadge} ${item.type === 'APK' ? styles.android : styles.windows}`}>
                <span className="material-symbols-outlined">{item.type === 'APK' ? 'android' : 'computer'}</span>
                {item.type === 'APK' ? 'Android' : 'Windows'}
              </span>
              <span className={styles.genreTag}>{item.genre}</span>
            </div>
            <h2 className={styles.featuredTitle}>{item.title}</h2>
            <div className={styles.featuredInfo}>
              <StarRating rating={item.rating || 4.5} />
              <span className={styles.infoSep}>•</span>
              <span className={styles.infoText}>{item.downloads || '—'} downloads</span>
              <span className={styles.infoSep}>•</span>
              <span className={styles.infoText}>{item.size}</span>
            </div>
            <a href={item.driveLink} target="_blank" rel="noopener noreferrer" className={styles.featuredDownloadBtn}>
              <span className="material-symbols-outlined">download</span>
              Free Download
            </a>
          </div>
        </div>
      ))}
      {items.length > 1 && (
        <div className={styles.sliderDots}>
          {items.map((_, idx) => (
            <button
              key={idx}
              className={`${styles.dot} ${idx === currentIndex ? styles.dotActive : ''}`}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function Home({ searchQuery, activeFilter, selectedCategory, setSelectedCategory }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [firebaseError, setFirebaseError] = useState(false);
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState('grid');
  const [selectedPlatform, setSelectedPlatform] = useState(null);

  useEffect(() => {
    let unsub;
    try {
      const q = query(collection(db, 'games'), orderBy('createdAt', 'desc'));
      unsub = onSnapshot(q, (snap) => {
        const data = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        setItems(data.length > 0 ? data : DEMO_ITEMS);
        setLoading(false);
      }, (err) => {
        console.warn('Firestore:', err.message);
        setItems(DEMO_ITEMS);
        setFirebaseError(true);
        setLoading(false);
      });
    } catch (err) {
      setItems(DEMO_ITEMS);
      setFirebaseError(true);
      setLoading(false);
    }
    return () => unsub && unsub();
  }, []);

  const filtered = items.filter((item) => {
    const matchActiveFilter = activeFilter === 'All' || item.type === activeFilter;
    const matchPlatform = !selectedPlatform || item.type === selectedPlatform;
    const matchCategory = !selectedCategory || item.genre === selectedCategory;
    const matchSearch = !searchQuery ||
      item.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.genre?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchActiveFilter && matchPlatform && matchCategory && matchSearch;
  }).sort((a, b) => {
    if (sortBy === 'name') return a.title?.localeCompare(b.title);
    if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
    return 0;
  });

  const featuredItems = items.slice(0, 5); // Take top 5 for carousel
  const apkCount = items.filter(i => i.type === 'APK').length;
  const pcCount = items.filter(i => i.type === 'PC Game').length;

  const [sidebarMode, setSidebarMode] = useState('expanded'); // expanded, collapsed, hover
  const [showControlMenu, setShowControlMenu] = useState(false);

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

  // Close control menu when clicking outside
  useEffect(() => {
    const handleClick = (e) => {
      if (!e.target.closest(`.${styles.sidebarControlWrap}`)) {
        setShowControlMenu(false);
      }
    };
    if (showControlMenu) window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, [showControlMenu]);

  return (
    <div className={styles.page}>
      {/* Sidebar */}
      <aside className={`${styles.sidebar} ${sidebarMode !== 'expanded' ? styles.sidebarCollapsed : ''} ${sidebarMode === 'hover' ? styles.sidebarHoverExpand : ''}`}>
        <div className={styles.sidebarScrollArea}>
          <div className={styles.sidebarSection}>
          <p className={styles.sidebarLabel}>Categories</p>
          <ul className={styles.sidebarList}>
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
            <span className="material-symbols-outlined">security</span>
            <p>All files are scanned. Downloads are safe & verified.</p>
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
                <button className={`${styles.controlMenuOption} ${sidebarMode === 'expanded' ? styles.controlMenuOptionActive : ''}`} onClick={() => setSidebarMode('expanded')}>
                  Expanded
                </button>
                <button className={`${styles.controlMenuOption} ${sidebarMode === 'collapsed' ? styles.controlMenuOptionActive : ''}`} onClick={() => setSidebarMode('collapsed')}>
                  Collapsed
                </button>
                <div className={styles.controlMenuDivider} />
                <button className={`${styles.controlMenuOption} ${sidebarMode === 'hover' ? styles.controlMenuOptionActive : ''}`} onClick={() => setSidebarMode('hover')}>
                  <span className="material-symbols-outlined" style={{ fontSize: '1rem', marginRight: '4px' }}>
                    {sidebarMode === 'hover' ? 'radio_button_checked' : 'radio_button_unchecked'}
                  </span>
                  Expand on hover
                </button>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className={styles.main}>
        {/* Featured Banner */}
        {!searchQuery && activeFilter === 'All' && !loading && (
          <FeaturedBanner items={featuredItems} />
        )}

        {/* Stats Strip */}
        <div className={styles.statsStrip}>
          <div className={styles.statItem}>
            <span className="material-symbols-outlined">library_books</span>
            <span><strong>{items.length}</strong> Total Files</span>
          </div>
          <div className={styles.statSep} />
          <div className={styles.statItem}>
            <span className="material-symbols-outlined" style={{ color: 'var(--android)' }}>android</span>
            <span><strong>{apkCount}</strong> APKs</span>
          </div>
          <div className={styles.statSep} />
          <div className={styles.statItem}>
            <span className="material-symbols-outlined" style={{ color: 'var(--windows)' }}>computer</span>
            <span><strong>{pcCount}</strong> PC Games</span>
          </div>
          <div className={styles.statSep} />
          <div className={styles.statItem}>
            <span className="material-symbols-outlined" style={{ color: 'var(--green)' }}>verified</span>
            <span>All files verified</span>
          </div>
        </div>

        {/* Content Header */}
        <div className={styles.contentHeader}>
          <div className={styles.contentHeaderLeft}>
            <h1 className={styles.sectionTitle}>
              {searchQuery
                ? `Search: "${searchQuery}"`
                : activeFilter === 'APK'
                ? 'Android APKs'
                : activeFilter === 'PC Game'
                ? 'PC Games'
                : 'All Games & APKs'}
            </h1>
            <span className={styles.resultCount}>{filtered.length} result{filtered.length !== 1 ? 's' : ''}</span>
          </div>
          <div className={styles.contentHeaderRight}>
            <select
              className={styles.sortSelect}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              id="sort-select"
            >
              <option value="newest">Newest First</option>
              <option value="name">A–Z</option>
              <option value="rating">Top Rated</option>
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

        {firebaseError && (
          <div className={styles.demoBanner}>
            <span className="material-symbols-outlined">info</span>
            Showing demo data — connect Firebase to manage real content.
          </div>
        )}

        {/* Grid / List */}
        {loading ? (
          <div className={`${styles.grid} ${styles.gridCols}`}>
            {[...Array(8)].map((_, i) => (
              <div key={i} className={styles.skeleton} />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className={styles.empty}>
            <span className="material-symbols-outlined">search_off</span>
            <h3>No results found</h3>
            <p>Try a different search term or category.</p>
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
