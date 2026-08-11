import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from '../firebase';
import toast from 'react-hot-toast';
import styles from './Admin.module.css';
import { seedDatabase } from '../utils/seedData';

const EMPTY_FORM = {
  title: '',
  type: 'APK',
  genre: '',
  badge: '',
  size: '',
  imageUrl: '',
  screenshots: '',
  driveLink: '',
  description: '',
  version: '',
  downloads: '',
  developer: '',
  publisher: '',
  releaseDate: '',
  sysOs: '',
  sysProcessor: '',
  sysMemory: '',
  sysGraphics: '',
  sysStorage: '',
};

export default function Admin() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [adding, setAdding] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  // Redirect if not logged in
  useEffect(() => {
    if (!user) navigate('/');
  }, [user, navigate]);

  useEffect(() => {
    const q = query(collection(db, 'games'), orderBy('createdAt', 'desc'));
    const unsub = onSnapshot(q, (snap) => {
      setItems(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return unsub;
  }, []);

  async function handleAdd(e) {
    e.preventDefault();
    if (!form.title || !form.driveLink) {
      toast.error('Title and Drive Link are required.');
      return;
    }
    setAdding(true);
    try {
      await addDoc(collection(db, 'games'), {
        ...form,
        createdAt: serverTimestamp(),
      });
      toast.success(`"${form.title}" added successfully!`);
      setForm(EMPTY_FORM);
      setShowForm(false);
    } catch (err) {
      toast.error('Failed to add item: ' + err.message);
    } finally {
      setAdding(false);
    }
  }

  async function handleDelete(id, title) {
    try {
      await deleteDoc(doc(db, 'games', id));
      toast.success(`"${title}" deleted.`);
      setDeleteId(null);
    } catch (err) {
      toast.error('Failed to delete: ' + err.message);
    }
  }

  async function handleLogout() {
    await logout();
    navigate('/');
  }

  return (
    <div className={styles.page}>
      {/* Sidebar */}
      <aside className={styles.sidebar}>
        <div className={styles.sidebarLogo}>APK<span>Nexus</span></div>
        <nav className={styles.sidebarNav}>
          <span className={`${styles.navItem} ${styles.active}`}>
            <span className="material-symbols-outlined">dashboard</span>
            Dashboard
          </span>
          <span className={styles.navItem} onClick={() => navigate('/')}>
            <span className="material-symbols-outlined">home</span>
            View Site
          </span>
        </nav>
        <div className={styles.sidebarBottom}>
          <div className={styles.adminUser}>
            <div className={styles.avatar}>
              <span className="material-symbols-outlined">person</span>
            </div>
            <div>
              <p className={styles.userEmail}>{user?.email}</p>
              <p className={styles.userRole}>Administrator</p>
            </div>
          </div>
          <button className={styles.logoutBtn} onClick={handleLogout}>
            <span className="material-symbols-outlined">logout</span>
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className={styles.content}>
        <header className={styles.topBar}>
          <div>
            <h1 className={styles.pageTitle}>Content Dashboard</h1>
            <p className={styles.pageDesc}>Manage all downloadable APKs and PC games</p>
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button 
              className={styles.addBtn} 
              style={{ background: 'var(--bg-3)', color: 'var(--text)' }}
              onClick={async () => {
                await seedDatabase();
                toast.success('Database seeded successfully!');
              }}
            >
              <span className="material-symbols-outlined">database</span>
              Seed Demo Data
            </button>
            <button className={styles.addBtn} onClick={() => setShowForm(true)}>
              <span className="material-symbols-outlined">add</span>
              Add New File
            </button>
          </div>
        </header>

        {/* Stats */}
        <div className={styles.statsRow}>
          {[
            { label: 'Total Files', value: items.length, icon: 'folder' },
            { label: 'APKs', value: items.filter(i => i.type === 'APK').length, icon: 'android' },
            { label: 'PC Games', value: items.filter(i => i.type === 'PC Game').length, icon: 'computer' },
          ].map((s) => (
            <div key={s.label} className={styles.statCard}>
              <span className="material-symbols-outlined">{s.icon}</span>
              <div>
                <p className={styles.statVal}>{s.value}</p>
                <p className={styles.statLbl}>{s.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Table */}
        <div className={styles.tableWrap}>
          <div className={styles.tableHeader}>
            <h2>All Files</h2>
          </div>
          {items.length === 0 ? (
            <div className={styles.emptyState}>
              <span className="material-symbols-outlined">inventory_2</span>
              <p>No files yet. Click "Add New File" to get started.</p>
            </div>
          ) : (
            <div className={styles.table}>
              <div className={styles.tableRow + ' ' + styles.tableHead}>
                <span>Title</span>
                <span>Type</span>
                <span>Genre</span>
                <span>Size</span>
                <span>Drive Link</span>
                <span>Actions</span>
              </div>
              {items.map((item) => (
                <div key={item.id} className={styles.tableRow}>
                  <span className={styles.itemTitle}>
                    {item.imageUrl && (
                      <img src={item.imageUrl} alt="" className={styles.thumb} />
                    )}
                    {item.title}
                  </span>
                  <span>
                    <span className={`${styles.typeBadge} ${item.type === 'APK' ? styles.apk : styles.pc}`}>
                      {item.type}
                    </span>
                  </span>
                  <span className={styles.muted}>{item.genre || '—'}</span>
                  <span className={styles.muted}>{item.size || '—'}</span>
                  <span>
                    <a href={item.driveLink} target="_blank" rel="noopener noreferrer" className={styles.driveLink}>
                      <span className="material-symbols-outlined">open_in_new</span>
                      Open
                    </a>
                  </span>
                  <span>
                    <button
                      className={styles.deleteBtn}
                      onClick={() => setDeleteId(item.id)}
                    >
                      <span className="material-symbols-outlined">delete</span>
                    </button>
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Add Form Modal */}
      {showForm && (
        <div className={styles.modalOverlay} onClick={() => setShowForm(false)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h3>Add New File</h3>
              <button onClick={() => setShowForm(false)} className={styles.closeBtn}>✕</button>
            </div>
            <form onSubmit={handleAdd} className={styles.form}>
              <div className={styles.formGrid}>
                {[
                  { key: 'title', label: 'Title *', placeholder: 'e.g., Neon Drift: Cyber City', type: 'text' },
                  { key: 'genre', label: 'Genre', placeholder: 'e.g., Racing / Action', type: 'text' },
                  { key: 'badge', label: 'Badge', placeholder: 'e.g., Modded, Premium', type: 'text' },
                  { key: 'size', label: 'File Size', placeholder: 'e.g., 1.2 GB', type: 'text' },
                  { key: 'imageUrl', label: 'Cover Image URL', placeholder: 'https://...', type: 'url' },
                  { key: 'screenshots', label: 'Screenshots URLs (comma separated)', placeholder: 'https://img1..., https://img2...', type: 'text' },
                  { key: 'driveLink', label: 'Google Drive Link *', placeholder: 'https://drive.google.com/...', type: 'url' },
                  { key: 'description', label: 'Description', placeholder: 'Game details...', type: 'textarea' },
                  { key: 'developer', label: 'Developer', placeholder: 'e.g., miHoYo', type: 'text' },
                  { key: 'publisher', label: 'Publisher', placeholder: 'e.g., Cognosphere', type: 'text' },
                  { key: 'releaseDate', label: 'Release Date', placeholder: 'e.g., Sep 28, 2020', type: 'text' },
                  { key: 'sysOs', label: 'Req: OS', placeholder: 'e.g., Windows 10 64-bit', type: 'text' },
                  { key: 'sysProcessor', label: 'Req: Processor', placeholder: 'e.g., Intel Core i5', type: 'text' },
                  { key: 'sysMemory', label: 'Req: Memory', placeholder: 'e.g., 8 GB RAM', type: 'text' },
                  { key: 'sysGraphics', label: 'Req: Graphics', placeholder: 'e.g., GTX 1060', type: 'text' },
                  { key: 'sysStorage', label: 'Req: Storage', placeholder: 'e.g., 50 GB', type: 'text' },
                ].map((f) => (
                  <div key={f.key} className={styles.field} style={f.type === 'textarea' ? { gridColumn: '1 / -1' } : {}}>
                    <label>{f.label}</label>
                    {f.type === 'textarea' ? (
                      <textarea
                        placeholder={f.placeholder}
                        value={form[f.key]}
                        onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                        rows={4}
                      />
                    ) : (
                      <input
                        type={f.type}
                        placeholder={f.placeholder}
                        value={form[f.key]}
                        onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                      />
                    )}
                  </div>
                ))}
                <div className={styles.field}>
                  <label>Type *</label>
                  <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                    <option value="APK">📱 APK (Android)</option>
                    <option value="PC Game">🖥 PC Game</option>
                  </select>
                </div>
              </div>
              <div className={styles.formActions}>
                <button type="button" className={styles.cancelBtn} onClick={() => setShowForm(false)}>Cancel</button>
                <button type="submit" className={styles.submitBtn} disabled={adding}>
                  {adding ? <span className={styles.spinner} /> : (
                    <><span className="material-symbols-outlined">upload</span> Add File</>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirm Modal */}
      {deleteId && (
        <div className={styles.modalOverlay} onClick={() => setDeleteId(null)}>
          <div className={`${styles.modal} ${styles.confirmModal}`} onClick={(e) => e.stopPropagation()}>
            <span className="material-symbols-outlined" style={{ fontSize: '3rem', color: '#ff6b6b' }}>warning</span>
            <h3>Delete this file?</h3>
            <p>This action cannot be undone.</p>
            <div className={styles.confirmActions}>
              <button className={styles.cancelBtn} onClick={() => setDeleteId(null)}>Cancel</button>
              <button
                className={styles.realDeleteBtn}
                onClick={() => handleDelete(deleteId, items.find(i => i.id === deleteId)?.title)}
              >
                <span className="material-symbols-outlined">delete</span>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
