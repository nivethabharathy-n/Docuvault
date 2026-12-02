import { Link } from "react-router-dom";
import { formatBytes } from "../state/DocumentContext";
import { getGroup, typeLabel } from "../utils/fileTypes";

export default function FileRow({ doc, onDelete }) {
  const group = getGroup(doc.name, doc.type) || "file";
  return (
    <div className="file-row">
      <div className={`file-type ${group}`}>{typeLabel(doc.name, doc.type)}</div>
      <div className="file-name-cell">
        <strong title={doc.name}>{doc.name}</strong>
        <span>{formatBytes(doc.size)} · {doc.createdAt.toLocaleDateString()}</span>
      </div>
      <div className="file-status">
        <span className={`status-pill ${doc.status}`}>{doc.status === "completed" ? "Uploaded" : "Uploading"}</span>
        {doc.status === "uploading" && <div className="mini-progress"><span style={{ width: `${doc.progress}%` }} /></div>}
      </div>
      <div className="file-actions">
        <Link className="icon-button" to={`/preview/${doc.id}`} title="Preview">↗</Link>
        <button className="icon-button danger-text" onClick={() => onDelete(doc.id)} title="Delete">×</button>
      </div>
    </div>
  );
}