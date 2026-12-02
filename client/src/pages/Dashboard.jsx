import { Link } from "react-router-dom";
import StatCard from "../components/StatCard";
import FileRow from "../components/FileRow";
import { useDocuments } from "../state/DocumentContext";

export default function Dashboard() {
  const { documents, removeDocument } = useDocuments();
  const completed = documents.filter((doc) => doc.status === "completed").length;
  const totalSize = documents.reduce((sum, doc) => sum + doc.size, 0);
  return (
    <>
      <section className="welcome-banner">
        <div><span className="eyebrow light">YOUR DIGITAL WORKSPACE</span><h2>Everything important,<br />in one secure place.</h2><p>Upload, organize and preview your documents with ease.</p><Link to="/upload" className="button button-white">Upload a document <span>→</span></Link></div>
        <div className="banner-art"><div className="art-sheet sheet-back"></div><div className="art-sheet sheet-front"><div className="art-line"></div><div className="art-line short"></div><div className="art-picture">↥</div><div className="art-line"></div><div className="art-line short"></div></div><div className="art-check">✓</div></div>
      </section>
      <section className="stats-grid">
        <StatCard label="Total documents" value={documents.length} note="Files in this session" icon="▤" tone="blue" />
        <StatCard label="Successfully uploaded" value={completed} note="Completed uploads" icon="✓" tone="green" />
        <StatCard label="Storage used" value={totalSize ? `${(totalSize / 1024 / 1024).toFixed(2)} MB` : "0 MB"} note="Maximum per file: 10 MB" icon="◫" tone="purple" />
        <StatCard label="Allowed formats" value="5 types" note="PDF, Image, Word, Excel and TXT" icon="◇" tone="orange" />
      </section>
      <section className="panel">
        <div className="section-head"><div><h3>Recent documents</h3><p>Your latest uploaded files</p></div><Link to="/documents" className="text-link">View all documents →</Link></div>
        {documents.length ? documents.slice(0, 5).map((doc) => <FileRow key={doc.id} doc={doc} onDelete={removeDocument} />) : <div className="empty-state"><div className="empty-icon">▤</div><strong>No documents yet</strong><p>Upload your first file to see it here.</p><Link to="/upload" className="button button-primary">Upload document</Link></div>}
      </section>
    </>
  );
}