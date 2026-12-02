import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useDocuments, formatBytes } from "../state/DocumentContext";
import { getGroup, typeLabel } from "../utils/fileTypes";

export default function Preview() {
  const { id } = useParams();
  const { documents } = useDocuments();
  const doc = documents.find((item) => item.id === id);
  const [text, setText] = useState("");
  const group = doc ? getGroup(doc.name, doc.type) : null;

  useEffect(() => {
    if (group !== "text" || !doc) return;
    fetch(doc.url)
      .then((r) => r.text())
      .then((t) => setText(t.slice(0, 5000)))
      .catch(() => setText("Could not read this text file."));
  }, [group, doc?.url]);

  if (!doc) return <section className="panel empty-state"><div className="empty-icon">?</div><strong>Document not found</strong><p>It may have been removed or the page was refreshed.</p><Link to="/documents" className="button button-primary">Back to documents</Link></section>;

  let content;
  if (group === "image") content = <img src={doc.url} alt={doc.name} />;
  else if (group === "pdf") content = <iframe title={doc.name} src={doc.url} />;
  else if (group === "text") content = <pre style={{ whiteSpace: "pre-wrap", padding: 16, width: "100%", overflow: "auto" }}>{text || "Loading..."}</pre>;
  else content = (
    <div className="empty-state">
      <div className="empty-icon">{typeLabel(doc.name, doc.type)}</div>
      <strong>No inline preview for this file type</strong>
      <p>Word and Excel files can't be previewed in the browser.</p>
      <a className="button button-primary" href={doc.url} download={doc.name}>Download file</a>
    </div>
  );

  return (
    <div className="preview-layout">
      <section className="panel preview-panel">
        <div className="section-head"><div><h3>Document preview</h3><p>Review the file before using it.</p></div><Link to="/documents" className="text-link">← Back to documents</Link></div>
        <div className="preview-canvas">{content}</div>
      </section>
      <aside className="panel details-panel"><h3>File information</h3><div className="detail-file-icon">{typeLabel(doc.name, doc.type)}</div><strong className="detail-name">{doc.name}</strong><span className={`status-pill ${doc.status}`}>{doc.status === "completed" ? "Uploaded successfully" : "Upload in progress"}</span><div className="detail-list"><div><span>File size</span><strong>{formatBytes(doc.size)}</strong></div><div><span>File type</span><strong>{doc.type || "unknown"}</strong></div><div><span>Upload date</span><strong>{doc.createdAt.toLocaleString()}</strong></div><div><span>Upload status</span><strong>{doc.status}</strong></div></div></aside>
    </div>
  );
}