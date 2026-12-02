import { useMemo, useState } from "react";
import FileRow from "../components/FileRow";
import { useDocuments } from "../state/DocumentContext";

export default function Documents() {
  const { documents, removeDocument } = useDocuments();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const filtered = useMemo(() => documents.filter((doc) => {
    const matchesName = doc.name.toLowerCase().includes(search.toLowerCase());
    const matchesType = filter === "all" || (filter === "pdf" ? doc.type === "application/pdf" : doc.type.startsWith("image/"));
    return matchesName && matchesType;
  }), [documents, search, filter]);
  return (
    <section className="panel">
      <div className="section-head"><div><h3>All documents</h3><p>{documents.length} files in your workspace</p></div><span className="count-badge">{filtered.length} shown</span></div>
      <div className="toolbar"><div className="search-box"><span>⌕</span><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search documents..." /></div><select value={filter} onChange={(e) => setFilter(e.target.value)}><option value="all">All file types</option><option value="pdf">PDF files</option><option value="image">Images</option></select></div>
      {filtered.length ? filtered.map((doc) => <FileRow key={doc.id} doc={doc} onDelete={removeDocument} />) : <div className="empty-state"><div className="empty-icon">⌕</div><strong>{documents.length ? "No matching documents" : "Your document list is empty"}</strong><p>{documents.length ? "Try another search or filter." : "Upload a file to get started."}</p></div>}
    </section>
  );
}