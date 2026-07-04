'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  User,
  FolderGit2,
  FileText,
  Boxes,
  GraduationCap,
  Briefcase,
  Mail,
  Users,
  Radio,
  LogOut,
  Plus,
  Trash2,
  Edit2,
  Upload,
  CheckCircle,
  Eye,
  Menu,
  X,
  Loader2,
  Calendar,
  Settings,
  Sun,
  Moon
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useTheme } from '@/contexts/ThemeContext';
import {
  Profile,
  Portfolio,
  Article,
  Skill,
  Education,
  Experience,
  Contact,
  User as UserType,
  DashboardStats
} from '@/types';
import SkeletonGrid from '@/components/SkeletonGrid';

type Tab =
  | 'dashboard'
  | 'profile'
  | 'portfolio'
  | 'articles'
  | 'skills'
  | 'education'
  | 'experience'
  | 'contacts'
  | 'users'
  | 'broadcast';

export default function AdminDashboard() {
  const router = useRouter();
  const { user, logout, loading: authLoading } = useAuth();
  const { theme, toggleTheme } = useTheme();
  
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState<DashboardStats | null>(null);

  // DB Data Lists
  const [profile, setProfile] = useState<Profile | null>(null);
  const [portfolios, setPortfolios] = useState<Portfolio[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [educations, setEducations] = useState<Education[]>([]);
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [usersList, setUsersList] = useState<UserType[]>([]);

  // Success / Error alerts
  const [alert, setAlert] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // CRUD Modal / State Handlers
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [uploadingFile, setUploadingFile] = useState(false);

  // Forms states
  const [profileForm, setProfileForm] = useState<Partial<Profile>>({});
  const [portfolioForm, setPortfolioForm] = useState<Partial<Portfolio>>({});
  const [articleForm, setArticleForm] = useState<Partial<Article>>({});
  const [skillForm, setSkillForm] = useState<Partial<Skill>>({});
  const [eduForm, setEduForm] = useState<Partial<Education>>({});
  const [expForm, setExpForm] = useState<Partial<Experience>>({});
  const [userForm, setUserForm] = useState<Partial<UserType>>({});
  const [broadcastForm, setBroadcastForm] = useState({ title: '', body: '' });

  // View Details Modal
  const [viewingContact, setViewingContact] = useState<Contact | null>(null);

  // Auth Protection
  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  // Fetch data on mount & tab changes
  useEffect(() => {
    if (!user) return;
    fetchTabContents();
  }, [activeTab, user]);

  const triggerAlert = (type: 'success' | 'error', message: string) => {
    setAlert({ type, message });
    setTimeout(() => setAlert(null), 4000);
  };

  const fetchTabContents = async () => {
    setLoading(true);
    try {
      if (activeTab === 'dashboard') {
        const res = await fetch('/api/admin/stats');
        if (res.ok) {
          const data = await res.json();
          setStats(data.stats);
        }
      } else if (activeTab === 'profile') {
        const res = await fetch('/api/profile');
        if (res.ok) {
          const data = await res.json();
          setProfile(data.profile);
          setProfileForm(data.profile || {});
        }
      } else if (activeTab === 'portfolio') {
        const res = await fetch('/api/portfolio');
        if (res.ok) {
          const data = await res.json();
          setPortfolios(data.portfolios || []);
        }
      } else if (activeTab === 'articles') {
        const res = await fetch('/api/articles');
        if (res.ok) {
          const data = await res.json();
          setArticles(data.articles || []);
        }
      } else if (activeTab === 'skills') {
        const res = await fetch('/api/skills');
        if (res.ok) {
          const data = await res.json();
          setSkills(data.skills || []);
        }
      } else if (activeTab === 'education') {
        const res = await fetch('/api/education');
        if (res.ok) {
          const data = await res.json();
          setEducations(data.educations || []);
        }
      } else if (activeTab === 'experience') {
        const res = await fetch('/api/experience');
        if (res.ok) {
          const data = await res.json();
          setExperiences(data.experiences || []);
        }
      } else if (activeTab === 'contacts') {
        const res = await fetch('/api/contacts');
        if (res.ok) {
          const data = await res.json();
          setContacts(data.contacts || []);
        }
      } else if (activeTab === 'users') {
        const res = await fetch('/api/users');
        if (res.ok) {
          const data = await res.json();
          setUsersList(data.users || []);
        }
      }
    } catch (e) {
      triggerAlert('error', 'Gagal memuat data dari server.');
    } finally {
      setLoading(false);
    }
  };

  // Helper file uploader directly into API endpoint
  const uploadAsset = async (e: React.ChangeEvent<HTMLInputElement>, targetFormSetter: any, fieldName: string) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingFile(true);
    const formData = new FormData();
    formData.append('file', file);
    formData.append('bucket', 'profile-assets');

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      if (res.ok) {
        targetFormSetter((prev: any) => ({ ...prev, [fieldName]: data.url }));
        triggerAlert('success', 'File berhasil diunggah!');
      } else {
        triggerAlert('error', data.error || 'Gagal mengunggah file.');
      }
    } catch (err) {
      triggerAlert('error', 'Terjadi kesalahan jaringan saat mengunggah.');
    } finally {
      setUploadingFile(false);
    }
  };

  // Profile Save
  const handleProfileSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profileForm),
      });
      const data = await res.json();
      if (res.ok) {
        setProfile(data.profile);
        triggerAlert('success', 'Profile berhasil disimpan!');
      } else {
        triggerAlert('error', data.error || 'Gagal menyimpan profile.');
      }
    } catch (err) {
      triggerAlert('error', 'Gagal menyimpan profile.');
    } finally {
      setLoading(false);
    }
  };

  // Generic Entity CRUD Save (Post / Put)
  const handleEntitySave = async (e: React.FormEvent, endpoint: string, formPayload: any, listUpdateFn: any) => {
    e.preventDefault();
    setLoading(true);
    const method = editId ? 'PUT' : 'POST';
    const finalUrl = editId ? `${endpoint}/${editId}` : endpoint;

    try {
      const res = await fetch(finalUrl, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formPayload),
      });

      const data = await res.json();
      if (res.ok) {
        triggerAlert('success', `Data berhasil ${editId ? 'diperbarui' : 'ditambahkan'}!`);
        setIsEditing(false);
        setEditId(null);
        fetchTabContents(); // Refetch active lists
      } else {
        triggerAlert('error', data.error || 'Gagal menyimpan data.');
      }
    } catch (err) {
      triggerAlert('error', 'Terjadi kesalahan sistem.');
    } finally {
      setLoading(false);
    }
  };

  // Generic Entity DELETE
  const handleEntityDelete = async (id: string, endpoint: string) => {
    if (!confirm('Apakah Anda yakin ingin menghapus data ini?')) return;
    setLoading(true);

    try {
      const res = await fetch(`${endpoint}/${id}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (res.ok) {
        triggerAlert('success', 'Data berhasil dihapus!');
        fetchTabContents();
      } else {
        triggerAlert('error', data.error || 'Gagal menghapus data.');
      }
    } catch (err) {
      triggerAlert('error', 'Gagal menghapus data.');
    } finally {
      setLoading(false);
    }
  };

  // Contact status mark read/unread
  const handleMarkContactRead = async (contact: Contact) => {
    try {
      const res = await fetch(`/api/contacts/${contact.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ is_read: !contact.is_read }),
      });
      if (res.ok) {
        fetchTabContents();
        if (viewingContact?.id === contact.id) {
          setViewingContact(prev => prev ? { ...prev, is_read: !prev.is_read } : null);
        }
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Broadcast Web Push Submit
  const handleBroadcastPush = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!broadcastForm.title || !broadcastForm.body) {
      triggerAlert('error', 'Judul dan pesan wajib diisi.');
      return;
    }
    setLoading(true);

    try {
      const res = await fetch('/api/notifications/broadcast', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(broadcastForm),
      });

      const data = await res.json();
      if (res.ok) {
        triggerAlert('success', data.message || 'Push Notification berhasil disiarkan!');
        setBroadcastForm({ title: '', body: '' });
      } else {
        triggerAlert('error', data.error || 'Gagal menyiarkan notifikasi.');
      }
    } catch (err) {
      triggerAlert('error', 'Terjadi kesalahan sistem.');
    } finally {
      setLoading(false);
    }
  };

  const startCreate = (tab: Tab) => {
    setIsEditing(true);
    setEditId(null);
    if (tab === 'portfolio') setPortfolioForm({});
    else if (tab === 'articles') setArticleForm({ author: user?.name });
    else if (tab === 'skills') setSkillForm({ level: 80, icon: 'Code' });
    else if (tab === 'education') setEduForm({});
    else if (tab === 'experience') setExpForm({});
    else if (tab === 'users') setUserForm({ role: 'admin' });
  };

  const startEdit = (tab: Tab, entity: any) => {
    setIsEditing(true);
    setEditId(entity.id);
    if (tab === 'portfolio') setPortfolioForm(entity);
    else if (tab === 'articles') setArticleForm(entity);
    else if (tab === 'skills') setSkillForm(entity);
    else if (tab === 'education') setEduForm(entity);
    else if (tab === 'experience') setExpForm(entity);
    else if (tab === 'users') setUserForm({ name: entity.name, email: entity.email, role: entity.role });
  };

  if (authLoading || !user) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center">
        <Loader2 className="h-10 w-10 text-blue-600 animate-spin" />
        <p className="text-sm text-slate-500 mt-4">Memuat panel administrasi...</p>
      </div>
    );
  }

  // Sidebar Menu Config
  const MENU_ITEMS = [
    { id: 'dashboard', label: 'Statistik', icon: LayoutDashboard },
    { id: 'profile', label: 'Profil Saya', icon: User },
    { id: 'portfolio', label: 'Portfolio', icon: FolderGit2 },
    { id: 'articles', label: 'Artikel', icon: FileText },
    { id: 'skills', label: 'Keahlian', icon: Boxes },
    { id: 'education', label: 'Pendidikan', icon: GraduationCap },
    { id: 'experience', label: 'Pengalaman', icon: Briefcase },
    { id: 'contacts', label: 'Pesan Kontak', icon: Mail, count: stats?.unreadContactsCount },
    { id: 'users', label: 'Pengelola User', icon: Users },
    { id: 'broadcast', label: 'Push Broadcast', icon: Radio },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col lg:flex-row -mt-24">
      
      {/* Mobile Drawer Trigger Bar */}
      <div className="lg:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 py-4 flex items-center justify-between mt-24">
        <span className="font-extrabold text-blue-600 dark:text-blue-400">CMS Panel</span>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 border border-slate-250 dark:border-slate-800 rounded-lg text-slate-600 dark:text-slate-350"
        >
          {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Sidebar Panel Drawer */}
      <div
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 pt-24 pb-8 transform transition-transform duration-300 lg:translate-x-0 lg:static lg:h-auto ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800/80 mb-4 hidden lg:block">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Navigasi Admin</p>
        </div>

        <nav className="space-y-1 px-2">
          {MENU_ITEMS.map((item) => {
            const MenuIcon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id as Tab);
                  setIsEditing(false);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10'
                    : 'text-slate-650 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800/50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <MenuIcon className="h-4 w-4" />
                  <span>{item.label}</span>
                </div>
                {item.count && item.count > 0 ? (
                  <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-rose-500 text-white animate-bounce">
                    {item.count}
                  </span>
                ) : null}
              </button>
            );
          })}
        </nav>

        {/* Footer controls: theme & logout */}
        <div className="absolute bottom-6 left-0 right-0 px-4 space-y-3">
          <button
            onClick={toggleTheme}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-slate-200 dark:border-slate-800 text-xs font-bold rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-500" /> : <Moon className="h-4 w-4 text-indigo-500" />}
            Mode {theme === 'dark' ? 'Terang' : 'Gelap'}
          </button>
          
          <button
            onClick={async () => {
              await logout();
              router.push('/login');
            }}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-rose-200 dark:border-rose-950/30 text-xs font-bold rounded-xl text-rose-600 dark:text-rose-450 hover:bg-rose-50 dark:hover:bg-rose-950/20"
          >
            <LogOut className="h-4 w-4" />
            Keluar (Logout)
          </button>
        </div>
      </div>

      {/* Main CMS Contents */}
      <div className="flex-1 p-4 sm:p-8 overflow-y-auto mt-4 lg:mt-24 max-w-5xl mx-auto w-full">
        
        {/* Floating Toast Notification Alert */}
        <AnimatePresence>
          {alert && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className={`fixed top-6 right-6 z-50 p-4 rounded-xl shadow-lg flex items-center gap-3 border ${
                alert.type === 'success'
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-950'
                  : 'bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-950/20 dark:text-rose-450 dark:border-rose-950'
              }`}
            >
              <CheckCircle className="h-5 w-5" />
              <span className="text-sm font-semibold">{alert.message}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tab Content Rendering */}
        <div className="space-y-6">
          
          {/* Header Title Bar */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
            <div>
              <h1 className="text-2xl font-black capitalize text-slate-850 dark:text-white">
                CMS: {activeTab === 'dashboard' ? 'Statistik & Ringkasan' : activeTab}
              </h1>
              <p className="text-xs text-slate-400 mt-0.5">
                Mengelola konten portfolio untuk NIM {user.name} ({user.email}).
              </p>
            </div>
            
            {/* Action buttons (New button for list elements) */}
            {!isEditing && ['portfolio', 'articles', 'skills', 'education', 'experience', 'users'].includes(activeTab) && (
              <button
                onClick={() => startCreate(activeTab)}
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl transition-all shadow-md hover:shadow-blue-500/10"
              >
                <Plus className="h-4 w-4" />
                Tambah Baru
              </button>
            )}
          </div>

          {/* TAB: DASHBOARD STATISTIK */}
          {activeTab === 'dashboard' && (
            <div className="space-y-8">
              {loading ? (
                <SkeletonGrid count={4} type="stats" />
              ) : stats ? (
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                  {/* Portfolio widget */}
                  <div className="glass-panel p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 shadow-sm">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">Total Portofolio</p>
                    <p className="text-3xl font-black mt-2 text-slate-850 dark:text-white">{stats.portfoliosCount}</p>
                  </div>
                  
                  {/* Articles widget */}
                  <div className="glass-panel p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 shadow-sm">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">Total Artikel</p>
                    <p className="text-3xl font-black mt-2 text-slate-850 dark:text-white">{stats.articlesCount}</p>
                  </div>

                  {/* Skills widget */}
                  <div className="glass-panel p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 shadow-sm">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">Total Keahlian</p>
                    <p className="text-3xl font-black mt-2 text-slate-850 dark:text-white">{stats.skillsCount}</p>
                  </div>

                  {/* Contacts widget */}
                  <div className="glass-panel p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 shadow-sm flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">Pesan Masuk</p>
                      <p className="text-3xl font-black mt-2 text-slate-850 dark:text-white">{stats.contactsCount}</p>
                    </div>
                    {stats.unreadContactsCount > 0 && (
                      <span className="text-[10px] font-bold text-rose-500 mt-2 block animate-pulse">
                        {stats.unreadContactsCount} pesan belum dibaca!
                      </span>
                    )}
                  </div>
                </div>
              ) : (
                <p>Gagal memuat ringkasan data statistik.</p>
              )}
            </div>
          )}

          {/* TAB: PROFILE UPDATE FORM */}
          {activeTab === 'profile' && (
            <div className="glass-panel p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800/50">
              {loading && !profile ? (
                <Loader2 className="h-6 w-6 animate-spin text-blue-600 mx-auto" />
              ) : (
                <form onSubmit={handleProfileSave} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Full Name */}
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Nama Lengkap</label>
                      <input
                        type="text"
                        required
                        value={profileForm.full_name || ''}
                        onChange={(e) => setProfileForm(prev => ({ ...prev, full_name: e.target.value }))}
                        className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white/30 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                      />
                    </div>

                    {/* NIM */}
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">NIM Mahasiswa</label>
                      <input
                        type="text"
                        value={profileForm.nim || ''}
                        onChange={(e) => setProfileForm(prev => ({ ...prev, nim: e.target.value }))}
                        className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white/30 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                      />
                    </div>

                    {/* Title */}
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Pekerjaan/Gelar Singkat</label>
                      <input
                        type="text"
                        value={profileForm.title || ''}
                        onChange={(e) => setProfileForm(prev => ({ ...prev, title: e.target.value }))}
                        className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white/30 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                      />
                    </div>

                    {/* Location */}
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Lokasi Diri</label>
                      <input
                        type="text"
                        value={profileForm.location || ''}
                        onChange={(e) => setProfileForm(prev => ({ ...prev, location: e.target.value }))}
                        className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white/30 text-slate-850 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Email Profil</label>
                      <input
                        type="email"
                        value={profileForm.email || ''}
                        onChange={(e) => setProfileForm(prev => ({ ...prev, email: e.target.value }))}
                        className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white/30 text-slate-850 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                      />
                    </div>

                    {/* Phone */}
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Telepon</label>
                      <input
                        type="text"
                        value={profileForm.phone || ''}
                        onChange={(e) => setProfileForm(prev => ({ ...prev, phone: e.target.value }))}
                        className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white/30 text-slate-850 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                      />
                    </div>

                    {/* Github */}
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Link GitHub</label>
                      <input
                        type="url"
                        value={profileForm.github || ''}
                        onChange={(e) => setProfileForm(prev => ({ ...prev, github: e.target.value }))}
                        className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white/30 text-slate-850 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                      />
                    </div>

                    {/* LinkedIn */}
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Link LinkedIn</label>
                      <input
                        type="url"
                        value={profileForm.linkedin || ''}
                        onChange={(e) => setProfileForm(prev => ({ ...prev, linkedin: e.target.value }))}
                        className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white/30 text-slate-850 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                      />
                    </div>
                  </div>

                  {/* Bio */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Bio Deskripsi</label>
                    <textarea
                      rows={4}
                      value={profileForm.bio || ''}
                      onChange={(e) => setProfileForm(prev => ({ ...prev, bio: e.target.value }))}
                      className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white/30 text-slate-850 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 resize-none"
                    />
                  </div>

                  {/* Asset Upload Fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-slate-100 dark:border-slate-800 pt-6">
                    {/* Photo Uploader */}
                    <div className="space-y-3">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Foto Profil</label>
                      <div className="flex items-center gap-4">
                        {profileForm.photo && (
                          <div className="h-16 w-16 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100">
                            <img src={profileForm.photo} alt="Profil" className="h-full w-full object-cover" />
                          </div>
                        )}
                        <label className="relative cursor-pointer flex items-center gap-2 px-4 py-2.5 border border-slate-200 dark:border-slate-800 text-xs font-bold rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800">
                          <Upload className="h-4 w-4" />
                          <span>Pilih Foto</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => uploadAsset(e, setProfileForm, 'photo')}
                            className="hidden"
                          />
                        </label>
                      </div>
                    </div>

                    {/* CV Uploader */}
                    <div className="space-y-3">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Downloadable CV PDF</label>
                      <div className="flex items-center gap-4">
                        {profileForm.cv_url && (
                          <span className="text-xs text-blue-600 font-semibold truncate max-w-[150px]">
                            CV terunggah &bull; PDF
                          </span>
                        )}
                        <label className="relative cursor-pointer flex items-center gap-2 px-4 py-2.5 border border-slate-200 dark:border-slate-800 text-xs font-bold rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800">
                          <Upload className="h-4 w-4" />
                          <span>Pilih PDF CV</span>
                          <input
                            type="file"
                            accept="application/pdf"
                            onChange={(e) => uploadAsset(e, setProfileForm, 'cv_url')}
                            className="hidden"
                          />
                        </label>
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading || uploadingFile}
                    className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl transition-all shadow-md"
                  >
                    {loading ? 'Menyimpan...' : 'Simpan Perubahan'}
                  </button>

                </form>
              )}
            </div>
          )}

          {/* TAB: PORTFOLIO CMS */}
          {activeTab === 'portfolio' && (
            <div>
              {isEditing ? (
                /* Edit/Create Form View */
                <form
                  onSubmit={(e) => handleEntitySave(e, '/api/portfolio', portfolioForm, setPortfolios)}
                  className="glass-panel p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 space-y-6"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Judul Proyek</label>
                      <input
                        type="text"
                        required
                        value={portfolioForm.title || ''}
                        onChange={(e) => setPortfolioForm(prev => ({ ...prev, title: e.target.value }))}
                        className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white/30 text-slate-850 dark:text-white"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Teknologi (Pisahkan koma)</label>
                      <input
                        type="text"
                        placeholder="React, Tailwind, Supabase"
                        value={portfolioForm.technology || ''}
                        onChange={(e) => setPortfolioForm(prev => ({ ...prev, technology: e.target.value }))}
                        className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white/30 text-slate-850 dark:text-white"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Link GitHub</label>
                      <input
                        type="url"
                        value={portfolioForm.github_link || ''}
                        onChange={(e) => setPortfolioForm(prev => ({ ...prev, github_link: e.target.value }))}
                        className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white/30 text-slate-850 dark:text-white"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Link Live Demo</label>
                      <input
                        type="url"
                        value={portfolioForm.demo_link || ''}
                        onChange={(e) => setPortfolioForm(prev => ({ ...prev, demo_link: e.target.value }))}
                        className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white/30 text-slate-850 dark:text-white"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Deskripsi Proyek</label>
                    <textarea
                      rows={4}
                      value={portfolioForm.description || ''}
                      onChange={(e) => setPortfolioForm(prev => ({ ...prev, description: e.target.value }))}
                      className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white/30 text-slate-850 dark:text-white resize-none"
                    />
                  </div>

                  <div className="space-y-2 border-t border-slate-100 dark:border-slate-800 pt-4">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wide block">Gambar Banner Proyek</label>
                    <div className="flex items-center gap-4">
                      {portfolioForm.image && (
                        <div className="h-16 w-28 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100">
                          <img src={portfolioForm.image} alt="Banner" className="h-full w-full object-cover" />
                        </div>
                      )}
                      <label className="relative cursor-pointer flex items-center gap-2 px-4 py-2.5 border border-slate-200 dark:border-slate-800 text-xs font-bold rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800">
                        <Upload className="h-4 w-4" />
                        <span>Pilih Gambar</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => uploadAsset(e, setPortfolioForm, 'image')}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>

                  <div className="flex gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                    <button
                      type="submit"
                      disabled={loading || uploadingFile}
                      className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl"
                    >
                      {loading ? 'Menyimpan...' : 'Simpan'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className="px-5 py-2.5 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-650 dark:text-slate-350 text-sm font-bold rounded-xl"
                    >
                      Batal
                    </button>
                  </div>
                </form>
              ) : (
                /* List View Table */
                <div className="glass-panel rounded-2xl border border-slate-200/50 dark:border-slate-800/50 overflow-hidden shadow-sm">
                  {loading && portfolios.length === 0 ? (
                    <div className="p-8 text-center"><Loader2 className="h-6 w-6 animate-spin text-blue-600 mx-auto" /></div>
                  ) : portfolios.length === 0 ? (
                    <div className="p-8 text-center text-slate-500">Belum ada data portfolio. Klik 'Tambah Baru'.</div>
                  ) : (
                    <table className="w-full text-left text-sm">
                      <thead className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-400 uppercase tracking-wide">
                        <tr>
                          <th className="px-6 py-4">Judul</th>
                          <th className="px-6 py-4">Teknologi</th>
                          <th className="px-6 py-4">Aksi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {portfolios.map((item) => (
                          <tr key={item.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/30">
                            <td className="px-6 py-4 font-bold text-slate-800 dark:text-white">{item.title}</td>
                            <td className="px-6 py-4 text-xs text-slate-505">{item.technology || '-'}</td>
                            <td className="px-6 py-4 flex items-center gap-3">
                              <button
                                onClick={() => startEdit('portfolio', item)}
                                className="p-2 border border-slate-200 hover:bg-slate-100 rounded-lg text-slate-600 dark:border-slate-850 dark:hover:bg-slate-800"
                              >
                                <Edit2 className="h-4 w-4" />
                              </button>
                              <button
                                onClick={() => handleEntityDelete(item.id, '/api/portfolio')}
                                className="p-2 border border-rose-200 hover:bg-rose-50 rounded-lg text-rose-600 dark:border-rose-950/20 dark:hover:bg-rose-950/20"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              )}
            </div>
          )}

          {/* TAB: ARTICLES CMS */}
          {activeTab === 'articles' && (
            <div>
              {isEditing ? (
                <form
                  onSubmit={(e) => handleEntitySave(e, '/api/articles', articleForm, setArticles)}
                  className="glass-panel p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 space-y-6"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Judul Artikel</label>
                      <input
                        type="text"
                        required
                        value={articleForm.title || ''}
                        onChange={(e) => {
                          const val = e.target.value;
                          const generatedSlug = val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
                          setArticleForm(prev => ({ ...prev, title: val, slug: generatedSlug }));
                        }}
                        className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white/30 text-slate-850 dark:text-white"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Slug (Unik)</label>
                      <input
                        type="text"
                        required
                        value={articleForm.slug || ''}
                        onChange={(e) => setArticleForm(prev => ({ ...prev, slug: e.target.value }))}
                        className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white/30 text-slate-850 dark:text-white"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Konten HTML / Teks</label>
                    <textarea
                      rows={10}
                      required
                      placeholder="Tulis artikel menggunakan pemformatan teks atau HTML tags..."
                      value={articleForm.content || ''}
                      onChange={(e) => setArticleForm(prev => ({ ...prev, content: e.target.value }))}
                      className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white/30 text-slate-850 dark:text-white font-mono resize-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Nama Penulis</label>
                      <input
                        type="text"
                        value={articleForm.author || ''}
                        onChange={(e) => setArticleForm(prev => ({ ...prev, author: e.target.value }))}
                        className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white/30 text-slate-850 dark:text-white"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide block">Gambar Cover</label>
                      <div className="flex items-center gap-4">
                        {articleForm.image && (
                          <div className="h-12 w-20 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100">
                            <img src={articleForm.image} alt="Banner" className="h-full w-full object-cover" />
                          </div>
                        )}
                        <label className="relative cursor-pointer flex items-center gap-2 px-4 py-2.5 border border-slate-200 dark:border-slate-800 text-xs font-bold rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800">
                          <Upload className="h-4 w-4" />
                          <span>Pilih Gambar</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => uploadAsset(e, setArticleForm, 'image')}
                            className="hidden"
                          />
                        </label>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                    <button
                      type="submit"
                      disabled={loading || uploadingFile}
                      className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl"
                    >
                      {loading ? 'Menyimpan...' : 'Simpan'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className="px-5 py-2.5 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-650 dark:text-slate-350 text-sm font-bold rounded-xl"
                    >
                      Batal
                    </button>
                  </div>
                </form>
              ) : (
                <div className="glass-panel rounded-2xl border border-slate-200/50 dark:border-slate-800/50 overflow-hidden shadow-sm">
                  {loading && articles.length === 0 ? (
                    <div className="p-8 text-center"><Loader2 className="h-6 w-6 animate-spin text-blue-600 mx-auto" /></div>
                  ) : articles.length === 0 ? (
                    <div className="p-8 text-center text-slate-500">Belum ada artikel dipublikasikan.</div>
                  ) : (
                    <table className="w-full text-left text-sm">
                      <thead className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-400 uppercase tracking-wide">
                        <tr>
                          <th className="px-6 py-4">Judul</th>
                          <th className="px-6 py-4">Penulis</th>
                          <th className="px-6 py-4">Slug</th>
                          <th className="px-6 py-4">Aksi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {articles.map((item) => (
                          <tr key={item.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/30">
                            <td className="px-6 py-4 font-bold text-slate-800 dark:text-white truncate max-w-[200px]">{item.title}</td>
                            <td className="px-6 py-4 text-xs">{item.author || '-'}</td>
                            <td className="px-6 py-4 text-xs font-mono text-slate-500">{item.slug || '-'}</td>
                            <td className="px-6 py-4 flex items-center gap-3">
                              <button
                                onClick={() => startEdit('articles', item)}
                                className="p-2 border border-slate-200 hover:bg-slate-100 rounded-lg text-slate-600 dark:border-slate-850 dark:hover:bg-slate-800"
                              >
                                <Edit2 className="h-4 w-4" />
                              </button>
                              <button
                                onClick={() => handleEntityDelete(item.id, '/api/articles')}
                                className="p-2 border border-rose-200 hover:bg-rose-50 rounded-lg text-rose-600 dark:border-rose-950/20 dark:hover:bg-rose-950/20"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              )}
            </div>
          )}

          {/* TAB: SKILLS CMS */}
          {activeTab === 'skills' && (
            <div>
              {isEditing ? (
                <form
                  onSubmit={(e) => handleEntitySave(e, '/api/skills', skillForm, setSkills)}
                  className="glass-panel p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 space-y-6"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Nama Skill</label>
                      <input
                        type="text"
                        required
                        placeholder="React.js"
                        value={skillForm.skill_name || ''}
                        onChange={(e) => setSkillForm(prev => ({ ...prev, skill_name: e.target.value }))}
                        className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white/30 text-slate-850 dark:text-white"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Kemampuan ({skillForm.level || 80}%)</label>
                      <input
                        type="range"
                        min="1"
                        max="100"
                        value={skillForm.level || 80}
                        onChange={(e) => setSkillForm(prev => ({ ...prev, level: Number(e.target.value) }))}
                        className="w-full py-3 h-2 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Icon Lucide (String)</label>
                      <select
                        value={skillForm.icon || 'Code'}
                        onChange={(e) => setSkillForm(prev => ({ ...prev, icon: e.target.value }))}
                        className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white/50 text-slate-850 dark:bg-slate-900"
                      >
                        <option value="Code">Code</option>
                        <option value="Atom">Atom (React)</option>
                        <option value="Database">Database (SQL)</option>
                        <option value="Server">Server (Backend)</option>
                        <option value="Smartphone">Smartphone (Mobile)</option>
                        <option value="Palette">Palette (UI/UX)</option>
                        <option value="Cloud">Cloud (DevOps)</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <button
                      type="submit"
                      disabled={loading}
                      className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl"
                    >
                      {loading ? 'Menyimpan...' : 'Simpan'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className="px-5 py-2.5 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-650 dark:text-slate-350 text-sm font-bold rounded-xl"
                    >
                      Batal
                    </button>
                  </div>
                </form>
              ) : (
                <div className="glass-panel rounded-2xl border border-slate-200/50 dark:border-slate-800/50 overflow-hidden shadow-sm">
                  {loading && skills.length === 0 ? (
                    <div className="p-8 text-center"><Loader2 className="h-6 w-6 animate-spin text-blue-600 mx-auto" /></div>
                  ) : skills.length === 0 ? (
                    <div className="p-8 text-center text-slate-500">Belum ada data keahlian.</div>
                  ) : (
                    <table className="w-full text-left text-sm">
                      <thead className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-400 uppercase tracking-wide">
                        <tr>
                          <th className="px-6 py-4">Nama Keahlian</th>
                          <th className="px-6 py-4">Kemampuan (%)</th>
                          <th className="px-6 py-4">Icon</th>
                          <th className="px-6 py-4">Aksi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {skills.map((item) => (
                          <tr key={item.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/30">
                            <td className="px-6 py-4 font-bold text-slate-800 dark:text-white">{item.skill_name}</td>
                            <td className="px-6 py-4 font-mono text-xs">{item.level}%</td>
                            <td className="px-6 py-4 text-xs font-mono">{item.icon || 'Code'}</td>
                            <td className="px-6 py-4 flex items-center gap-3">
                              <button
                                onClick={() => startEdit('skills', item)}
                                className="p-2 border border-slate-200 hover:bg-slate-100 rounded-lg text-slate-600 dark:border-slate-850 dark:hover:bg-slate-800"
                              >
                                <Edit2 className="h-4 w-4" />
                              </button>
                              <button
                                onClick={() => handleEntityDelete(item.id, '/api/skills')}
                                className="p-2 border border-rose-200 hover:bg-rose-50 rounded-lg text-rose-600 dark:border-rose-950/20 dark:hover:bg-rose-950/20"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              )}
            </div>
          )}

          {/* TAB: EDUCATION CMS */}
          {activeTab === 'education' && (
            <div>
              {isEditing ? (
                <form
                  onSubmit={(e) => handleEntitySave(e, '/api/education', eduForm, setEducations)}
                  className="glass-panel p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 space-y-6"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Nama Institusi/Sekolah</label>
                      <input
                        type="text"
                        required
                        value={eduForm.school || ''}
                        onChange={(e) => setEduForm(prev => ({ ...prev, school: e.target.value }))}
                        className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white/30 text-slate-850 dark:text-white"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Gelar (Degree)</label>
                      <input
                        type="text"
                        placeholder="D3 / D4 / S1 / SMA"
                        value={eduForm.degree || ''}
                        onChange={(e) => setEduForm(prev => ({ ...prev, degree: e.target.value }))}
                        className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white/30 text-slate-850 dark:text-white"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Jurusan (Major)</label>
                      <input
                        type="text"
                        placeholder="Teknik Informatika"
                        value={eduForm.major || ''}
                        onChange={(e) => setEduForm(prev => ({ ...prev, major: e.target.value }))}
                        className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white/30 text-slate-850 dark:text-white"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Tahun Mulai</label>
                        <input
                          type="number"
                          required
                          value={eduForm.start_year || ''}
                          onChange={(e) => setEduForm(prev => ({ ...prev, start_year: Number(e.target.value) }))}
                          className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white/30 text-slate-850 dark:text-white"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Tahun Selesai (Kosong = Sekarang)</label>
                        <input
                          type="number"
                          value={eduForm.end_year || ''}
                          onChange={(e) => setEduForm(prev => ({ ...prev, end_year: e.target.value ? Number(e.target.value) : undefined }))}
                          className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white/30 text-slate-850 dark:text-white"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Deskripsi Tambahan</label>
                    <textarea
                      rows={3}
                      value={eduForm.description || ''}
                      onChange={(e) => setEduForm(prev => ({ ...prev, description: e.target.value }))}
                      className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white/30 text-slate-850 dark:text-white resize-none"
                    />
                  </div>

                  <div className="flex gap-3 pt-4">
                    <button
                      type="submit"
                      disabled={loading}
                      className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl"
                    >
                      {loading ? 'Menyimpan...' : 'Simpan'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className="px-5 py-2.5 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-650 dark:text-slate-350 text-sm font-bold rounded-xl"
                    >
                      Batal
                    </button>
                  </div>
                </form>
              ) : (
                <div className="glass-panel rounded-2xl border border-slate-200/50 dark:border-slate-800/50 overflow-hidden shadow-sm">
                  {loading && educations.length === 0 ? (
                    <div className="p-8 text-center"><Loader2 className="h-6 w-6 animate-spin text-blue-600 mx-auto" /></div>
                  ) : educations.length === 0 ? (
                    <div className="p-8 text-center text-slate-500">Belum ada riwayat pendidikan.</div>
                  ) : (
                    <table className="w-full text-left text-sm">
                      <thead className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-400 uppercase tracking-wide">
                        <tr>
                          <th className="px-6 py-4">Institusi</th>
                          <th className="px-6 py-4">Gelar/Jurusan</th>
                          <th className="px-6 py-4">Tahun</th>
                          <th className="px-6 py-4">Aksi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {educations.map((item) => (
                          <tr key={item.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/30">
                            <td className="px-6 py-4 font-bold text-slate-800 dark:text-white">{item.school}</td>
                            <td className="px-6 py-4 text-xs">{item.degree} {item.major ? `- ${item.major}` : ''}</td>
                            <td className="px-6 py-4 font-mono text-xs">{item.start_year} - {item.end_year || 'Sekarang'}</td>
                            <td className="px-6 py-4 flex items-center gap-3">
                              <button
                                onClick={() => startEdit('education', item)}
                                className="p-2 border border-slate-200 hover:bg-slate-100 rounded-lg text-slate-600 dark:border-slate-850 dark:hover:bg-slate-800"
                              >
                                <Edit2 className="h-4 w-4" />
                              </button>
                              <button
                                onClick={() => handleEntityDelete(item.id, '/api/education')}
                                className="p-2 border border-rose-200 hover:bg-rose-50 rounded-lg text-rose-600 dark:border-rose-950/20 dark:hover:bg-rose-950/20"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              )}
            </div>
          )}

          {/* TAB: EXPERIENCE CMS */}
          {activeTab === 'experience' && (
            <div>
              {isEditing ? (
                <form
                  onSubmit={(e) => handleEntitySave(e, '/api/experience', expForm, setExperiences)}
                  className="glass-panel p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 space-y-6"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Nama Perusahaan</label>
                      <input
                        type="text"
                        required
                        value={expForm.company || ''}
                        onChange={(e) => setExpForm(prev => ({ ...prev, company: e.target.value }))}
                        className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white/30 text-slate-850 dark:text-white"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Posisi/Pekerjaan</label>
                      <input
                        type="text"
                        required
                        value={expForm.position || ''}
                        onChange={(e) => setExpForm(prev => ({ ...prev, position: e.target.value }))}
                        className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white/30 text-slate-850 dark:text-white"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Tanggal Mulai (YYYY-MM-DD)</label>
                      <input
                        type="date"
                        required
                        value={expForm.start_date ? expForm.start_date.substring(0, 10) : ''}
                        onChange={(e) => setExpForm(prev => ({ ...prev, start_date: e.target.value }))}
                        className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white/30 text-slate-850 dark:text-white"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Tanggal Selesai (Kosong = Sekarang)</label>
                      <input
                        type="date"
                        value={expForm.end_date ? expForm.end_date.substring(0, 10) : ''}
                        onChange={(e) => setExpForm(prev => ({ ...prev, end_date: e.target.value || undefined }))}
                        className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white/30 text-slate-850 dark:text-white"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Deskripsi Tanggung Jawab / Proyek</label>
                    <textarea
                      rows={4}
                      value={expForm.description || ''}
                      onChange={(e) => setExpForm(prev => ({ ...prev, description: e.target.value }))}
                      className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white/30 text-slate-850 dark:text-white resize-none"
                    />
                  </div>

                  <div className="flex gap-3 pt-4">
                    <button
                      type="submit"
                      disabled={loading}
                      className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl"
                    >
                      {loading ? 'Menyimpan...' : 'Simpan'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className="px-5 py-2.5 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-650 dark:text-slate-350 text-sm font-bold rounded-xl"
                    >
                      Batal
                    </button>
                  </div>
                </form>
              ) : (
                <div className="glass-panel rounded-2xl border border-slate-200/50 dark:border-slate-800/50 overflow-hidden shadow-sm">
                  {loading && experiences.length === 0 ? (
                    <div className="p-8 text-center"><Loader2 className="h-6 w-6 animate-spin text-blue-600 mx-auto" /></div>
                  ) : experiences.length === 0 ? (
                    <div className="p-8 text-center text-slate-500">Belum ada riwayat pengalaman kerja.</div>
                  ) : (
                    <table className="w-full text-left text-sm">
                      <thead className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-400 uppercase tracking-wide">
                        <tr>
                          <th className="px-6 py-4">Perusahaan</th>
                          <th className="px-6 py-4">Posisi</th>
                          <th className="px-6 py-4">Tanggal Mulai</th>
                          <th className="px-6 py-4">Aksi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {experiences.map((item) => (
                          <tr key={item.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/30">
                            <td className="px-6 py-4 font-bold text-slate-800 dark:text-white">{item.company}</td>
                            <td className="px-6 py-4 text-xs">{item.position}</td>
                            <td className="px-6 py-4 font-mono text-xs">
                              {item.start_date ? item.start_date.substring(0, 10) : '-'} s/d {item.end_date ? item.end_date.substring(0, 10) : 'Sekarang'}
                            </td>
                            <td className="px-6 py-4 flex items-center gap-3">
                              <button
                                onClick={() => startEdit('experience', item)}
                                className="p-2 border border-slate-200 hover:bg-slate-100 rounded-lg text-slate-600 dark:border-slate-850 dark:hover:bg-slate-800"
                              >
                                <Edit2 className="h-4 w-4" />
                              </button>
                              <button
                                onClick={() => handleEntityDelete(item.id, '/api/experience')}
                                className="p-2 border border-rose-200 hover:bg-rose-50 rounded-lg text-rose-600 dark:border-rose-950/20 dark:hover:bg-rose-950/20"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              )}
            </div>
          )}

          {/* TAB: CONTACT MESSAGES VIEWER */}
          {activeTab === 'contacts' && (
            <div className="space-y-6">
              {/* Message Details Overlay Modal */}
              <AnimatePresence>
                {viewingContact && (
                  <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-sm">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="glass-panel p-6 rounded-2xl max-w-lg w-full border border-slate-200 dark:border-slate-850 shadow-xl space-y-4"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Pesan Kontak</span>
                          <h2 className="text-xl font-bold text-slate-800 dark:text-white mt-0.5">{viewingContact.subject || 'No Subject'}</h2>
                        </div>
                        <button
                          onClick={() => setViewingContact(null)}
                          className="p-1 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-400"
                        >
                          <X className="h-5 w-5" />
                        </button>
                      </div>

                      <div className="space-y-2 text-xs border-y border-slate-100 dark:border-slate-800 py-3">
                        <p><span className="font-semibold text-slate-400">Pengirim:</span> {viewingContact.name} ({viewingContact.email})</p>
                        <p><span className="font-semibold text-slate-400">Dikirim:</span> {new Date(viewingContact.created_at).toLocaleString('id-ID')}</p>
                        <p>
                          <span className="font-semibold text-slate-400">Status:</span>{' '}
                          <span className={viewingContact.is_read ? 'text-emerald-500 font-bold' : 'text-rose-500 font-bold'}>
                            {viewingContact.is_read ? 'Sudah Dibaca' : 'Belum Dibaca'}
                          </span>
                        </p>
                      </div>

                      <p className="text-sm text-slate-650 dark:text-slate-350 bg-slate-50 dark:bg-slate-900/50 p-4 rounded-xl whitespace-pre-wrap leading-relaxed">
                        {viewingContact.message}
                      </p>

                      <div className="flex gap-3 pt-2">
                        <button
                          onClick={() => {
                            handleMarkContactRead(viewingContact);
                          }}
                          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg"
                        >
                          Tandai {viewingContact.is_read ? 'Belum Dibaca' : 'Sudah Dibaca'}
                        </button>
                        <button
                          onClick={async () => {
                            const cid = viewingContact.id;
                            setViewingContact(null);
                            await handleEntityDelete(cid, '/api/contacts');
                          }}
                          className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-lg"
                        >
                          Hapus Pesan
                        </button>
                      </div>
                    </motion.div>
                  </div>
                )}
              </AnimatePresence>

              {/* Messages Table */}
              <div className="glass-panel rounded-2xl border border-slate-200/50 dark:border-slate-800/50 overflow-hidden shadow-sm">
                {loading && contacts.length === 0 ? (
                  <div className="p-8 text-center"><Loader2 className="h-6 w-6 animate-spin text-blue-600 mx-auto" /></div>
                ) : contacts.length === 0 ? (
                  <div className="p-8 text-center text-slate-500">Kotak masuk pesan kosong.</div>
                ) : (
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-400 uppercase tracking-wide">
                      <tr>
                        <th className="px-6 py-4">Pengirim</th>
                        <th className="px-6 py-4">Subjek</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {contacts.map((item) => (
                        <tr key={item.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/30">
                          <td className="px-6 py-4">
                            <span className="font-bold text-slate-850 dark:text-white block">{item.name}</span>
                            <span className="text-[10px] text-slate-400 font-mono block mt-0.5">{item.email}</span>
                          </td>
                          <td className="px-6 py-4 text-xs truncate max-w-[200px]">{item.subject || '-'}</td>
                          <td className="px-6 py-4">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              item.is_read
                                ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400'
                                : 'bg-rose-50 text-rose-500 dark:bg-rose-950/20 dark:text-rose-450 animate-pulse'
                            }`}>
                              {item.is_read ? 'Dibaca' : 'Baru'}
                            </span>
                          </td>
                          <td className="px-6 py-4 flex items-center gap-3">
                            <button
                              onClick={() => {
                                setViewingContact(item);
                                if (!item.is_read) handleMarkContactRead(item); // auto mark read when opening
                              }}
                              className="p-2 border border-slate-200 hover:bg-slate-100 rounded-lg text-slate-650 dark:border-slate-850 dark:hover:bg-slate-800"
                            >
                              <Eye className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => handleEntityDelete(item.id, '/api/contacts')}
                              className="p-2 border border-rose-200 hover:bg-rose-50 rounded-lg text-rose-600 dark:border-rose-950/20 dark:hover:bg-rose-950/20"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          )}

          {/* TAB: USERS CMS */}
          {activeTab === 'users' && (
            <div>
              {isEditing ? (
                <form
                  onSubmit={(e) => handleEntitySave(e, '/api/users', userForm, setUsersList)}
                  className="glass-panel p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 space-y-6"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Nama Lengkap</label>
                      <input
                        type="text"
                        required
                        value={userForm.name || ''}
                        onChange={(e) => setUserForm(prev => ({ ...prev, name: e.target.value }))}
                        className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white/30 text-slate-850 dark:text-white"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Email</label>
                      <input
                        type="email"
                        required
                        value={userForm.email || ''}
                        onChange={(e) => setUserForm(prev => ({ ...prev, email: e.target.value }))}
                        className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white/30 text-slate-850 dark:text-white"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                        Kata Sandi {editId ? '(Kosongkan jika tidak diganti)' : ''}
                      </label>
                      <input
                        type="password"
                        required={!editId}
                        placeholder="••••••••"
                        value={userForm.password || ''}
                        onChange={(e) => setUserForm(prev => ({ ...prev, password: e.target.value }))}
                        className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white/30 text-slate-850 dark:text-white"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Hak Akses (Role)</label>
                      <select
                        value={userForm.role || 'admin'}
                        onChange={(e) => setUserForm(prev => ({ ...prev, role: e.target.value }))}
                        className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white/50 text-slate-850 dark:bg-slate-900"
                      >
                        <option value="admin">Administrator (Full CRUD)</option>
                        <option value="user">Operator (Read-only)</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <button
                      type="submit"
                      disabled={loading}
                      className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl"
                    >
                      {loading ? 'Menyimpan...' : 'Simpan'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className="px-5 py-2.5 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-650 dark:text-slate-350 text-sm font-bold rounded-xl"
                    >
                      Batal
                    </button>
                  </div>
                </form>
              ) : (
                <div className="glass-panel rounded-2xl border border-slate-200/50 dark:border-slate-800/50 overflow-hidden shadow-sm">
                  {loading && usersList.length === 0 ? (
                    <div className="p-8 text-center"><Loader2 className="h-6 w-6 animate-spin text-blue-600 mx-auto" /></div>
                  ) : usersList.length === 0 ? (
                    <div className="p-8 text-center text-slate-500">Belum ada user pengelola.</div>
                  ) : (
                    <table className="w-full text-left text-sm">
                      <thead className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-400 uppercase tracking-wide">
                        <tr>
                          <th className="px-6 py-4">Nama</th>
                          <th className="px-6 py-4">Email</th>
                          <th className="px-6 py-4">Akses (Role)</th>
                          <th className="px-6 py-4">Aksi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {usersList.map((item) => (
                          <tr key={item.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/30">
                            <td className="px-6 py-4 font-bold text-slate-800 dark:text-white">{item.name}</td>
                            <td className="px-6 py-4 text-xs font-mono">{item.email}</td>
                            <td className="px-6 py-4">
                              <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-blue-50 text-blue-600 dark:bg-blue-950/20 dark:text-blue-400">
                                {item.role}
                              </span>
                            </td>
                            <td className="px-6 py-4 flex items-center gap-3">
                              <button
                                onClick={() => startEdit('users', item)}
                                className="p-2 border border-slate-200 hover:bg-slate-100 rounded-lg text-slate-650 dark:border-slate-850 dark:hover:bg-slate-800"
                              >
                                <Edit2 className="h-4 w-4" />
                              </button>
                              <button
                                onClick={() => handleEntityDelete(item.id, '/api/users')}
                                disabled={item.id === user.id} // Cannot delete self
                                className="p-2 border border-rose-200 hover:bg-rose-50 rounded-lg text-rose-600 dark:border-rose-950/20 dark:hover:bg-rose-950/20 disabled:opacity-30 disabled:cursor-not-allowed"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              )}
            </div>
          )}

          {/* TAB: PUSH BROADCAST BROADCASTER */}
          {activeTab === 'broadcast' && (
            <div className="glass-panel p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 max-w-xl">
              <form onSubmit={handleBroadcastPush} className="space-y-6">
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-slate-800 dark:text-white">Siarkan Notifikasi Push PWA</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    Kirimkan notifikasi langsung ke desktop atau perangkat mobile semua user yang telah menyetujui izin notifikasi di website Anda.
                  </p>
                </div>

                {/* Title notification */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-550 dark:text-slate-400 uppercase tracking-wide">Judul Notifikasi</label>
                  <input
                    type="text"
                    required
                    placeholder="Selamat datang di Website Portfolio Jafar Khotob Al Fadil"
                    value={broadcastForm.title}
                    onChange={(e) => setBroadcastForm(prev => ({ ...prev, title: e.target.value }))}
                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white/30 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                {/* Body notification */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-550 dark:text-slate-400 uppercase tracking-wide">Isi Pesan Notifikasi</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Terima kasih telah mengunjungi website saya."
                    value={broadcastForm.body}
                    onChange={(e) => setBroadcastForm(prev => ({ ...prev, body: e.target.value }))}
                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white/30 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="flex items-center justify-center gap-2 w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl transition-all shadow-md"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Menyiarkan...</span>
                    </>
                  ) : (
                    <>
                      <Radio className="h-4 w-4 text-emerald-400" />
                      <span>Kirim Siaran (Broadcast)</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          )}

        </div>
      </div>

    </div>
  );
}
