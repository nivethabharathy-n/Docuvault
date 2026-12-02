import { useState } from "react";
import { ALLOWED_TYPES, MAX_FILE_SIZE } from "../state/DocumentContext";

export default function Settings() {
  const [notifications, setNotifications] = useState(true);
  const [previews, setPreviews] = useState(true);
  return (
    <div className="settings-grid">
      <section className="panel settings-panel"><div className="section-head"><div><h3>Upload preferences</h3><p>These are the validation rules used by this frontend demo.</p></div></div>
        <div className="setting-row"><div><strong>Maximum file size</strong><p>Files larger than this limit are rejected.</p></div><span className="setting-value">10 MB</span></div>
        <div className="setting-row"><div><strong>Allowed file formats</strong><p>Only these formats can be uploaded.</p></div><div className="format-chips"><b>PDF</b><b>PNG</b><b>JPG</b><b>WORD</b><b>EXCEL</b><b>TXT</b></div></div>
        <div className="setting-row"><div><strong>Allowed MIME types</strong><p>{ALLOWED_TYPES.join(", ")}</p></div></div>
        <div className="setting-row"><div><strong>Automatic preview</strong><p>Show a preview after selecting a document.</p></div><button className={`toggle ${previews ? "on" : ""}`} onClick={() => setPreviews(!previews)} aria-label="Toggle automatic preview"><span /></button></div>
        <div className="setting-row"><div><strong>Upload notifications</strong><p>Show upload status in the activity area.</p></div><button className={`toggle ${notifications ? "on" : ""}`} onClick={() => setNotifications(!notifications)} aria-label="Toggle notifications"><span /></button></div>
      </section>
      <section className="panel security-panel"><div className="security-shield">✓</div><h3>Security information</h3><p>This frontend validates file type and size before adding files to the simulated upload queue.</p><ul><li>Client-side validation</li><li>Browser-generated preview URLs</li><li>Temporary session storage only</li></ul><div className="demo-warning">For production, validate files again on the Node.js server. Never trust client-side checks alone.</div></section>
    </div>
  );
}