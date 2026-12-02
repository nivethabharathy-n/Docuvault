import { NavLink, Routes, Route, Navigate, useLocation } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Upload from "./pages/Upload";
import Documents from "./pages/Documents";
import Preview from "./pages/Preview";
import Settings from "./pages/Settings";

const navItems = [
  { to: "/", label: "Dashboard", icon: "▦" },
  { to: "/upload", label: "Upload files", icon: "⇧" },
  { to: "/documents", label: "My documents", icon: "▤" },
  { to: "/settings", label: "Settings", icon: "⚙" },
];

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">D</div>
        <div><strong>DocuVault</strong><span>DOCUMENT MANAGER</span></div>
      </div>
      <div className="nav-caption">WORKSPACE</div>
      <nav>
        {navItems.map((item) => (
          <NavLink key={item.to} to={item.to} end={item.to === "/"}>
            <span className="nav-icon">{item.icon}</span>{item.label}
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <div className="secure-card">
          <div className="secure-icon">✓</div>
          <strong>Your files, organized.</strong>
          <p>This demo keeps uploaded files in your current browser session.</p>
        </div>
        <div className="profile">
          <div className="avatar">NB</div>
          <div><strong>Nivetha Bharathy</strong><span>Team 10 · SEC</span></div>
          <span className="more">•••</span>
        </div>
      </div>
    </aside>
  );
}

function Header() {
  const location = useLocation();
  const titles = {
    "/": ["Dashboard", "Here’s what’s happening with your documents."],
    "/upload": ["Upload documents", "Add files safely and keep everything in one place."],
    "/documents": ["My documents", "Search, preview and manage your uploaded files."],
    "/settings": ["Settings", "Configure your document upload preferences."],
  };
  const [title, subtitle] = titles[location.pathname] || ["Document preview", "Review your selected document."];
  return (
    <header className="topbar">
      <div className="mobile-brand"><span className="brand-mark">D</span><strong>DocuVault</strong></div>
      <div className="breadcrumb">Workspace <span>/</span> {title}</div>
      <div className="top-actions"><span className="status-dot"></span><span className="top-status">Demo workspace</span><div className="avatar small">NB</div></div>
      <div className="page-heading"><div><h1>{title}</h1><p>{subtitle}</p></div></div>
    </header>
  );
}

export default function App() {
  return (
    <div className="app-shell">
      <Sidebar />
      <main className="main-area">
        <Header />
        <div className="page-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/upload" element={<Upload />} />
            <Route path="/documents" element={<Documents />} />
            <Route path="/preview/:id" element={<Preview />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
        <footer>© 2026 DocuVault · Virtusa Team 10 mini project</footer>
      </main>
    </div>
  );
}