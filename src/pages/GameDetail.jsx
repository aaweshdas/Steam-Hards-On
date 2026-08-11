import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';
import styles from './GameDetail.module.css';

export default function GameDetail() {
  const { id } = useParams();
  const [game, setGame] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchGame() {
      try {
        const docRef = doc(db, 'games', id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setGame({ id: docSnap.id, ...docSnap.data() });
        } else {
          setGame(null);
        }
      } catch (error) {
        console.error("Error fetching game:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchGame();
  }, [id]);

  if (loading) {
    return (
      <div className={styles.page}>
        <div className={styles.loading}>
          <span className="material-symbols-outlined" style={{ fontSize: '3rem', animation: 'spin 1s linear infinite' }}>autorenew</span>
          <p>Loading Game Data...</p>
        </div>
      </div>
    );
  }

  if (!game) {
    return (
      <div className={styles.page}>
        <div className={styles.notFound}>
          <span className="material-symbols-outlined" style={{ fontSize: '4rem', color: 'var(--text-3)' }}>videogame_asset_off</span>
          <h2>Game not found</h2>
          <p>The game you're looking for doesn't exist or was removed.</p>
          <Link to="/" className={styles.backBtn}>Back to Store</Link>
        </div>
      </div>
    );
  }

  const screenshotsList = game.screenshots 
    ? game.screenshots.split(',').map(s => s.trim()).filter(Boolean) 
    : [];

  return (
    <div className={styles.page}>
      <div 
        className={styles.heroBanner} 
        style={{ backgroundImage: `url(${game.imageUrl || 'https://placehold.co/1920x1080/1a1a1e/9898a8?text=?'})` }}
      >
        <div className={styles.heroOverlay} />
        <Link to="/" className={styles.backNav}>
          <span className="material-symbols-outlined">arrow_back</span>
          Back to Store
        </Link>
        <div className={styles.heroContent}>
          <img 
            src={game.imageUrl || 'https://placehold.co/400x400/1a1a1e/9898a8?text=?'} 
            alt={game.title} 
            className={styles.heroThumb} 
          />
          <div className={styles.heroInfo}>
            <div className={styles.metaTop}>
              <span className={`${styles.platformBadge} ${game.type === 'APK' ? styles.android : styles.windows}`}>
                <span className="material-symbols-outlined">{game.type === 'APK' ? 'android' : 'computer'}</span>
                {game.type === 'APK' ? 'Android' : 'Windows'}
              </span>
              {game.genre && <span className={styles.genreTag}>{game.genre}</span>}
              {game.badge && <span className={styles.gameBadge}>{game.badge}</span>}
            </div>
            <h1 className={styles.title}>{game.title}</h1>
            <div className={styles.metaStats}>
               {game.rating && (
                 <span className={styles.rating}>
                   <span className="material-symbols-outlined">star</span> {game.rating}
                 </span>
               )}
               {game.size && <span>• {game.size}</span>}
               {game.version && <span>• {game.version}</span>}
               {game.downloads && <span>• {game.downloads}</span>}
            </div>
            <a href={game.driveLink || '#'} target="_blank" rel="noopener noreferrer" className={styles.downloadBtn}>
              <span className="material-symbols-outlined">download</span>
              Download Now
            </a>
          </div>
        </div>
      </div>

      <div className={styles.mainContent}>
        <div className={styles.contentGrid}>
          <div className={styles.leftCol}>
            <div className={styles.descriptionSection}>
              <h2>About this game</h2>
              <p className={styles.descriptionText}>
                {game.description || "No description provided."}
              </p>
            </div>

            {screenshotsList.length > 0 && (
              <div className={styles.screenshotsSection}>
                <h2>Screenshots</h2>
                <div className={styles.gallery}>
                  {screenshotsList.map((img, idx) => (
                    <img key={idx} src={img} alt={`Screenshot ${idx + 1}`} className={styles.galleryImg} />
                  ))}
                </div>
              </div>
            )}
          </div>
          
          <div className={styles.rightCol}>
            <div className={styles.detailsCard}>
              <h3>Game Info</h3>
              {game.developer && (
                <div className={styles.detailRow}>
                  <span className={styles.detailLabel}>Developer</span>
                  <span className={styles.detailValue}>{game.developer}</span>
                </div>
              )}
              {game.publisher && (
                <div className={styles.detailRow}>
                  <span className={styles.detailLabel}>Publisher</span>
                  <span className={styles.detailValue}>{game.publisher}</span>
                </div>
              )}
              {game.releaseDate && (
                <div className={styles.detailRow}>
                  <span className={styles.detailLabel}>Release Date</span>
                  <span className={styles.detailValue}>{game.releaseDate}</span>
                </div>
              )}
              {game.version && (
                <div className={styles.detailRow}>
                  <span className={styles.detailLabel}>Version</span>
                  <span className={styles.detailValue}>{game.version}</span>
                </div>
              )}
              {game.size && (
                <div className={styles.detailRow}>
                  <span className={styles.detailLabel}>File Size</span>
                  <span className={styles.detailValue}>{game.size}</span>
                </div>
              )}
            </div>

            {(game.sysOs || game.sysProcessor || game.sysMemory || game.sysGraphics || game.sysStorage) && (
              <div className={styles.detailsCard}>
                <h3>System Requirements</h3>
                {game.sysOs && (
                  <div className={styles.detailRow}>
                    <span className={styles.detailLabel}>OS</span>
                    <span className={styles.detailValue}>{game.sysOs}</span>
                  </div>
                )}
                {game.sysProcessor && (
                  <div className={styles.detailRow}>
                    <span className={styles.detailLabel}>Processor</span>
                    <span className={styles.detailValue}>{game.sysProcessor}</span>
                  </div>
                )}
                {game.sysMemory && (
                  <div className={styles.detailRow}>
                    <span className={styles.detailLabel}>Memory</span>
                    <span className={styles.detailValue}>{game.sysMemory}</span>
                  </div>
                )}
                {game.sysGraphics && (
                  <div className={styles.detailRow}>
                    <span className={styles.detailLabel}>Graphics</span>
                    <span className={styles.detailValue}>{game.sysGraphics}</span>
                  </div>
                )}
                {game.sysStorage && (
                  <div className={styles.detailRow}>
                    <span className={styles.detailLabel}>Storage</span>
                    <span className={styles.detailValue}>{game.sysStorage}</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
