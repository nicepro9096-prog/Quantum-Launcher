import React, { useState } from 'react';
import { BrowserRouter, Link, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { CustomThemeProvider } from './ThemeContext';
import { LanguageProvider } from './LanguageContext';
import { FavoritesProvider } from './pages/Applications/FavoritesContext';
import Home from './pages/Home/Home';
import Monitoring from './pages/Monitoring/Monitoring';
import DiskAnalysis from './pages/DiskAnalysis/DiskAnalysis';
import Applications from './pages/Applications/Applications';
import RutorParser from './pages/Applications/RutorParser';
import FavoritesPage from './pages/Applications/isbrannoe';
import Downloads from './pages/Downloads/Downloads';
import Settings from './pages/Settings/Settings';
import { Assistant, ErrorBoundary } from './pages/Quantum/Assistant';
import { Admin, Profile, User } from './pages/Quantum/Account';
import { Sparkles as AutoAwesome, Zap as Bolt, LayoutDashboard as Dashboard, Gamepad2 as SportsEsports, Wrench as Build, Settings as SettingsIcon, UserRound as PersonOutline, ShieldCheck as AdminPanelSettings, Activity as MonitorHeart, HardDrive as Storage, ArrowRight as ArrowForward, PanelsTopLeft as Apps, Heart as Favorite, Download } from 'lucide-react';
import { appWindow } from '@tauri-apps/api/window';
import './i18n';
import './quantum.css';

const isTauri = '__TAURI_IPC__' in window;
const nav = [
  { to: '/', label: 'Overview', icon: Dashboard },
  { to: '/library', label: 'Games & apps', icon: SportsEsports },
  { to: '/utilities', label: 'PC utilities', icon: Build },
  { to: '/assistant', label: 'AI assistant', icon: AutoAwesome },
  { to: '/settings', label: 'Settings', icon: SettingsIcon },
];
function Shell() {
  const [user, setUser] = useState<User | null>(null);
  const location = useLocation();
  const [key, setKey] = useState('');
  const [models, setModels] = useState<string[]>([]);
  const [model, setModel] = useState('');
  const active = (path: string) => path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);
  return <div className="shell">
    <aside className="sidebar-q">
      <Link to="/" className="brand"><span className="brand-mark"><Bolt /></span><span>QUANTUM <small>LAUNCHER</small></span></Link>
      <div className="sidebar-label">WORKSPACE</div>
      <nav aria-label="Main navigation">{nav.map(({to,label,icon: Icon}) => <Link key={to} to={to} className={'nav-item ' + (active(to) ? 'active' : '')}><Icon /> <span>{label}</span>{active(to) && <span className="nav-dot" />}</Link>)}
      {user?.role === 'admin' && <Link to="/admin" className={'nav-item ' + (active('/admin') ? 'active' : '')}><AdminPanelSettings /><span>Admin panel</span></Link>}</nav>
      <div className="sidebar-bottom"><div className="sidebar-tip"><AutoAwesome /><strong>A little more power.</strong><p>Your games, tools, and ideas in one place.</p><Link to="/assistant">Meet your assistant <ArrowForward /></Link></div>
      <Link to="/profile" className="profile-link"><span className="avatar"><PersonOutline /></span><span><strong>{user?.name || 'Your profile'}</strong><small>{user ? 'Local demo account' : 'Sign in to get started'}</small></span><ArrowForward className="profile-arrow" /></Link></div>
    </aside>
    <div className="main-shell"><header className="topbar" data-tauri-drag-region><span className="breadcrumb">QUANTUM <span>/</span> {nav.find(x => active(x.to))?.label.toUpperCase() || (location.pathname === '/admin' ? 'ADMIN PANEL' : 'WORKSPACE')}</span><div className="top-actions"><span className="status"><i /> SYSTEM READY</span><Link to="/profile" className="top-profile" aria-label="Open profile"><PersonOutline /></Link>{isTauri && <div className="window-controls"><button aria-label="Minimize" onClick={() => appWindow.minimize()}>−</button><button aria-label="Maximize" onClick={() => appWindow.toggleMaximize()}>□</button><button aria-label="Close" onClick={() => appWindow.close()}>×</button></div>}</div></header>
      <main className="content"><Routes>
        <Route path="/" element={<Overview />} />
        <Route path="/library" element={<><PageHeading eyebrow="YOUR COLLECTION" title="Games & apps" description="Your space for everything you play and use." /><div className="legacy-wrap"><Home /></div></>} />
        <Route path="/utilities" element={<Utilities />} />
        <Route path="/assistant" element={<ErrorBoundary><Assistant apiKey={key} setApiKey={setKey} models={models} setModels={setModels} model={model} setModel={setModel} /></ErrorBoundary>} />
        <Route path="/profile" element={<Profile user={user} setUser={setUser} />} />
        <Route path="/admin" element={user?.role === 'admin' ? <Admin /> : <Navigate to="/profile" replace />} />
        <Route path="/settings" element={<><PageHeading eyebrow="MAKE IT YOURS" title="Settings" description="Adjust your launcher experience." /><div className="legacy-wrap"><Settings /></div></>} />
        <Route path="/monitoring" element={<Monitoring />} /><Route path="/disk-analysis" element={<DiskAnalysis />} />
        <Route path="/applications" element={<Applications />} /><Route path="/rutor" element={<RutorParser />} /><Route path="/favorites" element={<FavoritesPage />} /><Route path="/download-page" element={<Downloads />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes></main>
    </div>
  </div>;
}
export function PageHeading({eyebrow,title,description}: {eyebrow:string; title:string; description:string}) { return <div className="page-heading"><div className="eyebrow"><span /> {eyebrow}</div><h1>{title}</h1><p>{description}</p></div>; }
function Overview() { return <><div className="welcome-line"><div><span className="eyebrow"><span /> YOUR COMMAND CENTER</span><h1>Welcome to <em>Quantum.</em></h1><p>All your worlds. One place.</p></div><span className="edition">✦ &nbsp; YOUR LAUNCHER, REIMAGINED</span></div>
  <div className="hero"><div className="hero-content"><span className="hero-kicker">THE NEXT LEVEL STARTS HERE</span><h2>Everything you need.<br/><em>Ready to launch.</em></h2><p>Your library, your tools, and a little extra intelligence — all together in one place.</p><Link to="/library" className="primary-button">Explore your library <ArrowForward /></Link></div><div className="hero-art" aria-hidden="true"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orb"><Bolt /></div><span className="spark s1">✦</span><span className="spark s2">✧</span></div><span className="hero-index">01 / 03</span></div>
  <div className="section-title"><div><span className="eyebrow"><span /> QUICK ACCESS</span><h2>Your workspace</h2></div><span>EVERYTHING WITHIN REACH</span></div>
  <div className="quick-grid"><Quick to="/library" icon={<SportsEsports />} tag="01 / COLLECTION" title="Games & apps" text="Pick up where you left off." /><Quick to="/utilities" icon={<Build />} tag="02 / PERFORMANCE" title="PC utilities" text="Keep your system in check." /><Quick to="/assistant" icon={<AutoAwesome />} tag="03 / INTELLIGENCE" title="AI assistant" text="A little help, whenever you need it." /></div>
  <div className="bottom-note"><span><i /> ALL SYSTEMS GO</span><span>MADE FOR YOUR NEXT ADVENTURE &nbsp; ✦</span></div></>; }
function Quick({to,icon,tag,title,text}: {to:string;icon:React.ReactNode;tag:string;title:string;text:string}) { return <Link className="quick-card" to={to}><div className="card-top"><span className="card-icon">{icon}</span><ArrowForward className="card-arrow" /></div><span className="card-tag">{tag}</span><h3>{title}</h3><p>{text}</p></Link>; }
function Utilities() { return <><PageHeading eyebrow="YOUR TOOLKIT" title="PC utilities" description="A clearer picture of your system, all in one place." /><div className="quick-grid"><Quick to="/monitoring" icon={<MonitorHeart />} tag="SYSTEM" title="System monitor" text="See system information and processes." /><Quick to="/disk-analysis" icon={<Storage />} tag="STORAGE" title="Disk analysis" text="Explore what's taking up space." /><Quick to="/applications" icon={<Apps />} tag="DISCOVER" title="Applications" text="Browse the existing application catalog." /><Quick to="/favorites" icon={<Favorite />} tag="SAVED" title="Favorites" text="Find your saved items." /><Quick to="/download-page" icon={<Download />} tag="TRANSFERS" title="Downloads" text="Open your downloads." /></div></>; }
export default function App() { return <FavoritesProvider><LanguageProvider><CustomThemeProvider><BrowserRouter><Shell /></BrowserRouter></CustomThemeProvider></LanguageProvider></FavoritesProvider>; }
