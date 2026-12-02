import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useDocuments, validateFile, formatBytes } from "../state/DocumentContext";
import { ACCEPT, typeLabel } from "../utils/fileTypes";

export default function Upload() {
  const inputRef = useRef(null);
  const { addDocument, documents } = useDocuments();
  const [dragging, setDragging] = useState(false);
  const [messages, setMessages] = useState([]);
  const [selected, setSelected] = useState([]);

  const processFiles = (fileList) => {
    const incoming = Array.from(fileList || []);
    const nextMessages = [];
    const valid = [];
    incoming.forEach((file) => {
      const error = validateFile(file);
      if (error) nextMessages.push({ name: file.name, error });
      else valid.push(file);
    });
    setMessages(nextMessages);
    setSelected(valid.map((file) => ({ name: file.name, size: formatBytes(file.size) })));
    valid.forEach((file) => addDocument(file));
  };

  return (
    <div className="upload-layout">
      <section className="panel upload-panel">
        <div className="section-head"><div><h3>Upload your files</h3><p>Select files from your device or drag them into the area below.</p></div><span className="step-label">STEP 01 / 01</span></div>
        <div className={`drop-zone ${dragging ? "dragging" : ""}`} onDragOver={(e) => { e.preventDefault(); setDragging(true); }} onDragLeave={() => setDragging(false)} onDrop={(e) => { e.preventDefault(); setDragging(false); processFiles(e.dataTransfer.files); }}>
          <div className="upload-cloud">⇧</div>
          <h3>Drag and drop your files here</h3>
          <p>or browse files from your computer</p>
          <button className="button button-primary" onClick={() => inputRef.current?.click()}>Browse files</button>
          <input ref={inputRef} type="file" multiple accept={ACCEPT} hidden onChange={(e) => { processFiles(e.target.files); e.target.value = ""; }} />
          <div className="drop-hint">Maximum file size: 10 MB per file</div>
        </div>
        <div className="format-row"><span>Supported formats</span><div><b>PDF</b><b>PNG</b><b>JPG</b><b>DOCX</b><b>XLSX</b><b>TXT</b></div></div>
        {messages.length > 0 && <div className="alert-list"><strong>Some files could not be added</strong>{messages.map((m, i) => <p key={i}>⚠ {m.name}: {m.error}</p>)}</div>}
        {selected.length > 0 && <div className="success-list"><strong>Added to upload queue</strong>{selected.map((f, i) => <p key={i}>✓ {f.name} <span>{f.size}</span></p>)}</div>}
      </section>
      <aside className="panel tips-panel">
        <div className="tips-icon">✦</div><h3>Before you upload</h3><p className="muted">A few things to remember for a smooth upload experience.</p>
        <div className="tip-item"><span>✓</span><div><strong>Check file format</strong><p>Only PDF, PNG, JPG, Word, Excel and TXT files are accepted.</p></div></div>
        <div className="tip-item"><span>✓</span><div><strong>Keep files under 10 MB</strong><p>Large files will be rejected during validation.</p></div></div>
        <div className="tip-item"><span>✓</span><div><strong>Preview before sharing</strong><p>Check your document after uploading.</p></div></div>
        <Link to="/documents" className="text-link">Go to my documents →</Link>
      </aside>
      <section className="panel upload-queue"><div className="section-head"><div><h3>Upload activity</h3><p>Current session uploads</p></div><span className="count-badge">{documents.length} files</span></div>
        {documents.length ? documents.slice(0, 4).map((doc) => <div className="queue-item" key={doc.id}><div className="file-type pdf">{typeLabel(doc.name, doc.type)}</div><div className="queue-info"><strong>{doc.name}</strong><div className="progress-track"><span style={{ width: `${doc.progress}%` }} /></div><small>{doc.status === "completed" ? "Upload complete" : doc.status === "failed" ? `Failed: ${doc.error}` : `${doc.progress}% uploaded`}</small></div><span className="queue-check">{doc.status === "completed" ? "✓" : doc.status === "failed" ? "✗" : "…"}</span></div>) : <p className="muted">Your upload activity will appear here.</p>}
      </section>
    </div>
  );
}