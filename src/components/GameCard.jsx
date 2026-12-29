import styles from './GameCard.module.css';
import { useNavigate } from 'react-router-dom';

function Stars({ rating }) {
  if (!rating) return null;
  return (
    <div className={styles.stars}>
      {[1,2,3,4,5].map(s => (
        <svg key={s} viewBox="0 0 16 16" fill={s <= Math.round(rating) ? '#eab308' : 'none'} stroke="#eab308" strokeWidth="1.5">
          <path d="M8 1.5l1.77 3.58 3.95.57-2.86 2.79.68 3.93L8 10.27l-3.54 1.1.68-3.93L2.28 5.65l3.95-.57z" />
        </svg>
      ))}
      <span>{rating}</span>
    </div>
  );
}

export default function GameCard({ item, listMode }) {
  const isAPK = item.type === 'APK';
  const navigate = useNavigate();

  const handleCardClick = (e) => {
    // Prevent navigation if clicking the download link
    if (e.target.closest('a')) return;
    if (item.id && String(item.id).startsWith('cat-')) {
      window.open(item.driveLink || '#', '_blank', 'noopener,noreferrer');
      return;
    }
    navigate(`/game/${item.id}`);
  };

  if (listMode) {
    return (
      <div className={styles.listCard} onClick={handleCardClick} style={{ cursor: 'pointer' }}>
        <img
          src={item.imageUrl || 'https://placehold.co/80x80/1a1a1e/9898a8?text=?'}
          alt={item.title}
          className={styles.listThumb}
          loading="lazy"
          onError={(e) => { e.target.src = 'https://placehold.co/80x80/1a1a1e/9898a8?text=?'; }}
        />
        <div className={styles.listInfo}>
          <div className={styles.listTop}>
            <h3 className={styles.listTitle}>{item.title}</h3>
            <div className={styles.listBadges}>
              {item.badge && <span className={styles.badge}>{item.badge}</span>}
              <span className={`${styles.platform} ${isAPK ? styles.androidPill : styles.windowsPill}`}>
                <span className="material-symbols-outlined">{isAPK ? 'android' : 'computer'}</span>
                {isAPK ? 'Android' : 'Windows'}
              </span>
            </div>
          </div>
          <div className={styles.listMeta}>
            {item.genre && <span className={styles.metaTag}>{item.genre}</span>}
            {item.version && <span className={styles.metaItem}>{item.version}</span>}
            {item.size && (
              <span className={styles.metaItem}>
                <span className="material-symbols-outlined">hard_drive</span>
                {item.size}
              </span>
            )}
            {item.downloads && (
              <span className={styles.metaItem}>
                <span className="material-symbols-outlined">download</span>
                {item.downloads}
              </span>
            )}
            <Stars rating={item.rating} />
          </div>
        </div>
        <a
          href={item.driveLink || '#'}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.listDownloadBtn}
          id={`download-list-${item.id}`}
        >
          <span className="material-symbols-outlined">download</span>
          Download
        </a>
      </div>
    );
  }

  return (
    <div className={styles.card} id={`card-${item.id}`} onClick={handleCardClick} style={{ cursor: 'pointer' }}>
      {/* Thumbnail */}
      <div className={styles.thumbWrap}>
        <img
          src={item.imageUrl || 'https://placehold.co/280x160/1a1a1e/9898a8?text=?'}
          alt={item.title}
          className={styles.thumb}
          loading="lazy"
          onError={(e) => { e.target.src = 'https://placehold.co/280x160/1a1a1e/9898a8?text=?'; }}
        />
        {/* Platform overlay */}
        <span className={`${styles.platformOverlay} ${isAPK ? styles.androidOverlay : styles.windowsOverlay}`}>
          <span className="material-symbols-outlined">{isAPK ? 'android' : 'computer'}</span>
        </span>
        {/* Badge */}
        {item.badge && <span className={styles.thumbBadge}>{item.badge}</span>}
        {/* Hover overlay */}
        <div className={styles.hoverOverlay}>
          <a
            href={item.driveLink || '#'}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.quickDownload}
            id={`download-${item.id}`}
          >
            <span className="material-symbols-outlined">download</span>
            Download
          </a>
        </div>
      </div>

      {/* Body */}
      <div className={styles.body}>
        <h3 className={styles.title}>{item.title}</h3>

        <div className={styles.metaRow}>
          {item.genre && <span className={styles.genre}>{item.genre}</span>}
          {item.version && <span className={styles.version}>{item.version}</span>}
        </div>

        {item.rating && <Stars rating={item.rating} />}

        <div className={styles.bottomRow}>
          {item.size && (
            <span className={styles.size}>
              <span className="material-symbols-outlined">hard_drive</span>
              {item.size}
            </span>
          )}
          {item.downloads && (
            <span className={styles.dlCount}>
              <span className="material-symbols-outlined">download</span>
              {item.downloads}
            </span>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className={styles.footer}>
        <a
          href={item.driveLink || '#'}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.downloadBtn}
        >
          <span className="material-symbols-outlined">download</span>
          Free Download
        </a>
      </div>
    </div>
  );
}
