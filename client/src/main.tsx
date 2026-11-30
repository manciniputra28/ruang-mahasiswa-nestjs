import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowUp, ArrowUpRight, Check, ChevronDown, Command, Filter, GraduationCap, LoaderCircle, Mail, Plus, Search, SlidersHorizontal, Sparkles, X } from 'lucide-react';
import './styles.css';

type Student = { id: number; name: string; email: string; major: string };
const API = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';
const colors = ['#f3d1c7', '#d5e3d5', '#e6dcae', '#d8d6e9', '#e7cfb1', '#d4e1e7'];

function App() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [majorFilter, setMajorFilter] = useState('Semua jurusan');
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState<Student | null>(null);
  const [form, setForm] = useState({ name: '', email: '', major: '' });
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');
  const [sortAsc, setSortAsc] = useState(true);

  const loadStudents = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API}/students`);
      if (!response.ok) throw new Error('Gagal memuat data mahasiswa.');
      setStudents(await response.json()); setError('');
    } catch { setError('Server belum terhubung. Pastikan API NestJS berjalan di port 3000.'); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { void loadStudents(); }, [loadStudents]);
  useEffect(() => { if (!notice) return; const timer = setTimeout(() => setNotice(''), 2800); return () => clearTimeout(timer); }, [notice]);

  const majors = useMemo(() => ['Semua jurusan', ...new Set(students.map((student) => student.major))], [students]);
  const visibleStudents = useMemo(() => students.filter((student) => {
    const matchesQuery = `${student.name} ${student.email} ${student.major}`.toLowerCase().includes(query.toLowerCase());
    return matchesQuery && (majorFilter === 'Semua jurusan' || student.major === majorFilter);
  }).sort((a, b) => sortAsc ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)), [students, query, majorFilter, sortAsc]);
  const openCreate = () => { setEditing(null); setForm({ name: '', email: '', major: '' }); setModal(true); };
  const openEdit = (student: Student) => { setEditing(student); setForm({ name: student.name, email: student.email, major: student.major }); setModal(true); };
  const saveStudent = async (event: React.FormEvent) => {
    event.preventDefault(); setSaving(true);
    try {
      const response = await fetch(editing ? `${API}/students/${editing.id}` : `${API}/students`, { method: editing ? 'PATCH' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      const data = await response.json();
      if (!response.ok) throw new Error(Array.isArray(data.message) ? data.message.join(', ') : data.message || 'Tidak dapat menyimpan data.');
      setModal(false); setNotice(editing ? 'Data mahasiswa diperbarui.' : 'Mahasiswa baru berhasil ditambahkan.'); await loadStudents();
    } catch (e) { setError(e instanceof Error ? e.message : 'Terjadi kesalahan.'); }
    finally { setSaving(false); }
  };
  const deleteStudent = async (student: Student) => {
    if (!window.confirm(`Hapus data ${student.name}?`)) return;
    try { const response = await fetch(`${API}/students/${student.id}`, { method: 'DELETE' }); if (!response.ok) throw new Error('Gagal menghapus data.'); setNotice(`${student.name} dihapus dari daftar.`); await loadStudents(); }
    catch (e) { setError(e instanceof Error ? e.message : 'Terjadi kesalahan.'); }
  };
  const initials = (name: string) => name.split(' ').slice(0, 2).map((part) => part[0]).join('').toUpperCase();
  const closeModal = () => setModal(false);

  return <div className="app-shell">
    <aside className="sidebar">
      <a className="brand" href="#home"><span className="brand-icon"><Command size={18} strokeWidth={2.4} /></span><span className="brand-name">ruang<span>.</span></span></a>
      <div className="workspace-switch"><span className="workspace-monogram">IF</span><span className="workspace-copy"><b>Informatika</b><small>Fakultas Ilmu Komputer</small></span><ChevronDown size={15} /></div>
      <div className="side-label">WORKSPACE</div>
      <nav className="side-nav"><a className="nav-item" href="#overview"><span className="nav-dot" />Ringkasan</a><a className="nav-item active" href="#students"><span className="nav-active-mark" /><GraduationCap size={16} />Mahasiswa<span className="nav-count">{students.length}</span></a><a className="nav-item" href="#programs"><span className="nav-dot" />Program studi</a></nav>
      <div className="sidebar-bottom"><div className="side-label">SEMESTER AKTIF</div><div className="semester-card"><span className="semester-icon"><Sparkles size={15} /></span><span><b>Ganjil 2025/2026</b><small>Tahun akademik berjalan</small></span><span className="online-dot" /></div><div className="profile"><div className="profile-avatar">AR</div><span className="profile-copy"><b>Admin Ruang</b><small>Administrator</small></span><ChevronDown size={15} /></div></div>
    </aside>

    <main className="main-content" id="home"><header className="topbar"><div className="breadcrumbs"><span>Workspace</span><span className="crumb-slash">/</span><b>Mahasiswa</b></div><div className="topbar-right"><span className="live-status"><i />Sistem aktif</span><span className="topbar-divider" /><button className="icon-button help-button" aria-label="Bantuan">?</button><div className="topbar-avatar">AR</div></div></header>
      <div className="content-wrap" id="students">
        <div className="page-intro"><div><div className="eyebrow"><span className="eyebrow-line" />DIREKTORI AKADEMIK <span className="eyebrow-year">/ 2025—26</span></div><h1>Daftar mahasiswa<span className="title-period">.</span></h1><p className="intro-copy">Kenali mereka yang sedang merangkai masa depan lewat teknologi.</p></div><button className="primary-button" onClick={openCreate}><Plus size={17} />Mahasiswa baru<ArrowUpRight size={15} className="button-arrow" /></button></div>
        <section className="stats-grid" aria-label="Ringkasan mahasiswa"><div className="stat-card total-card"><div className="stat-top"><span className="stat-label">TOTAL MAHASISWA</span><span className="stat-icon"><GraduationCap size={17} /></span></div><div className="stat-bottom"><strong>{students.length.toString().padStart(2, '0')}</strong><span className="stat-note"><span className="stat-trend">↗</span> terdaftar</span></div><div className="stat-rule"><span /></div></div><div className="stat-card"><div className="stat-top"><span className="stat-label">PROGRAM STUDI</span><span className="stat-icon muted-icon">⌘</span></div><div className="stat-bottom"><strong>{Math.max(majors.length - 1, 0).toString().padStart(2, '0')}</strong><span className="stat-note">bidang studi</span></div><div className="program-pips">{majors.slice(1, 6).map((major, index) => <i key={major} style={{ backgroundColor: colors[index % colors.length] }} title={major} />)}</div></div><div className="stat-card"><div className="stat-top"><span className="stat-label">TAHUN AKADEMIK</span><span className="academic-pill"><i /> BERJALAN</span></div><div className="academic-year">2025 <span>—</span> 2026</div><div className="academic-caption">Semester ganjil <span className="caption-separator">·</span> Sep—Jan</div><div className="academic-line"><i /></div></div></section>
        <section className="directory-panel"><div className="panel-heading"><div><div className="panel-kicker">DIRECTORY <span>—</span> DATA MAHASISWA</div><h2>Semua mahasiswa <span>{String(visibleStudents.length).padStart(2, '0')}</span></h2></div><div className="panel-actions"><button className="filter-button" onClick={() => setSortAsc(!sortAsc)}><SlidersHorizontal size={15} />Urutkan {sortAsc ? <ArrowDown size={13} /> : <ArrowUp size={13} />}</button><div className="filter-select-wrap"><Filter size={14} /><select value={majorFilter} onChange={(event) => setMajorFilter(event.target.value)} aria-label="Filter jurusan">{majors.map((major) => <option key={major}>{major}</option>)}</select><ChevronDown size={13} className="select-chevron" /></div></div></div>
          <div className="table-toolbar"><div className="result-count">MENAMPILKAN <b>{String(visibleStudents.length).padStart(2, '0')}</b> DARI {String(students.length).padStart(2, '0')} MAHASISWA</div><label className="search-box"><Search size={15} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Cari nama, email, jurusan..." /><kbd>⌘ K</kbd></label></div>
          <div className="table-scroll"><table><thead><tr><th className="student-head">MAHASISWA</th><th>EMAIL</th><th>PROGRAM STUDI</th><th>ID</th><th><span className="sr-only">AKSI</span></th></tr></thead><tbody>
            {loading ? <tr><td colSpan={5} className="empty-cell"><LoaderCircle className="spin" size={20} />Memuat data mahasiswa...</td></tr> : visibleStudents.length ? visibleStudents.map((student, index) => <tr key={student.id}><td><div className="student-cell"><span className="student-avatar" style={{ background: colors[index % colors.length] }}>{initials(student.name)}</span><span className="student-name">{student.name}</span><span className="row-dot" /></div></td><td><span className="email-cell"><Mail size={13} />{student.email}</span></td><td><span className="major-tag"><i style={{ backgroundColor: colors[(majors.indexOf(student.major) - 1) % colors.length] || colors[0] }} />{student.major}</span></td><td><span className="id-cell">STU—{String(student.id).padStart(4, '0')}</span></td><td><div className="row-actions"><button onClick={() => openEdit(student)} aria-label={`Edit ${student.name}`} title="Edit">Edit</button><button onClick={() => void deleteStudent(student)} aria-label={`Hapus ${student.name}`} title="Hapus"><X size={14} /></button></div></td></tr>) : <tr><td colSpan={5} className="empty-cell"><div className="empty-icon"><Search size={18} /></div><b>{query || majorFilter !== 'Semua jurusan' ? 'Tidak ada hasil yang cocok' : 'Belum ada mahasiswa'}</b><span>{query ? 'Coba kata kunci yang lain.' : 'Tambahkan mahasiswa pertama untuk memulai.'}</span></td></tr>}
          </tbody></table></div><div className="table-footer"><span><i className="footer-pulse" />DATA DIPERBARUI LANGSUNG DARI API</span><button onClick={() => void loadStudents()}>Segarkan daftar <ArrowUpRight size={13} /></button></div>
        </section>
        <footer className="page-footer"><span>DIBUAT UNTUK TUMBUH BERSAMA <span className="footer-star">✳</span></span><span>RUANG AKADEMIK <b>·</b> 2025</span></footer>
      </div>
    </main>
    {error && <div className="toast error-toast"><span className="toast-icon">!</span>{error}<button onClick={() => setError('')} aria-label="Tutup"><X size={15} /></button></div>}
    {notice && <div className="toast success-toast"><span className="toast-icon"><Check size={15} /></span>{notice}</div>}
    {modal && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) closeModal(); }}><form className="student-modal" onSubmit={saveStudent}><div className="modal-top"><span className="modal-icon"><GraduationCap size={20} /></span><button type="button" className="modal-close" onClick={closeModal} aria-label="Tutup"><X size={17} /></button></div><div className="modal-kicker">DIREKTORI AKADEMIK / {editing ? 'UBAH DATA' : 'ENTRI BARU'}</div><h3>{editing ? 'Perbarui mahasiswa' : 'Mahasiswa baru'}<span>.</span></h3><p>Lengkapi informasi di bawah untuk {editing ? 'memperbarui data mahasiswa.' : 'menambahkan ke direktori.'}</p><label className="form-label">NAMA LENGKAP<input autoFocus minLength={3} required placeholder="cth. Alya Putri" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></label><label className="form-label">ALAMAT EMAIL<input type="email" required placeholder="nama@kampus.ac.id" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} /></label><label className="form-label">PROGRAM STUDI<input required placeholder="cth. Informatika" value={form.major} onChange={(event) => setForm({ ...form, major: event.target.value })} /></label><div className="modal-buttons"><button type="button" className="cancel-button" onClick={closeModal}>Batal</button><button className="primary-button modal-submit" disabled={saving}>{saving ? <LoaderCircle size={15} className="spin" /> : <>{editing ? 'Simpan perubahan' : 'Tambahkan mahasiswa'}<ArrowUpRight size={14} /></>}</button></div></form></div>}
  </div>;
}

createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>);
