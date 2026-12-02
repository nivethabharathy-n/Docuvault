import { createContext, useContext, useEffect, useMemo, useState } from "react";
import axios from "axios";
import { FILE_GROUPS, getGroup } from "../utils/fileTypes";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
const DocumentContext = createContext(null);

export const ALLOWED_TYPES = Object.values(FILE_GROUPS).flatMap((g) => g.mimes);
export const MAX_FILE_SIZE = 10 * 1024 * 1024;

export function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

// Checks the file BEFORE upload. The type is decided by the file
// extension, because the browser's MIME type is unreliable for Office files.
export function validateFile(file) {
  if (!getGroup(file.name)) {
    return "Unsupported format. Choose a PDF, PNG, JPG, Word, Excel or TXT file.";
  }
  if (file.size > MAX_FILE_SIZE) {
    return "File is larger than the 10 MB limit.";
  }
  if (file.size === 0) return "This file is empty.";
  return "";
}

export function DocumentProvider({ children }) {
  const [documents, setDocuments] = useState([]);

  const patch = (id, changes) =>
    setDocuments((current) => current.map((d) => (d.id === id ? { ...d, ...changes } : d)));

  // load files already stored on the server
  useEffect(() => {
    axios.get(`${API}/files`)
      .then(({ data }) => {
        const fromServer = data.map((f) => ({
          id: f.id,
          serverId: f.id,
          name: f.originalName,
          size: f.size,
          type: f.mimeType,
          url: `${API}/files/${f.id}`,
          status: "completed",
          progress: 100,
          createdAt: new Date(f.uploadedAt),
        })).reverse();
        setDocuments((current) => {
          const known = new Set(current.map((d) => d.serverId).filter(Boolean));
          return [...current, ...fromServer.filter((d) => !known.has(d.serverId))];
        });
      })
      .catch(() => {}); // server offline: ignore
  }, []);

  const addDocument = (file) => {
    const id = `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const item = {
      id,
      name: file.name,
      size: file.size,
      type: file.type,
      file,
      url: URL.createObjectURL(file), // instant local preview
      status: "uploading",
      progress: 0,
      createdAt: new Date(),
    };
    setDocuments((current) => [item, ...current]);

    const form = new FormData();
    form.append("file", file); // field name must be "file"
    axios.post(`${API}/upload`, form, {
      onUploadProgress: (e) => {
        if (e.total) patch(id, { progress: Math.min(99, Math.round((e.loaded * 100) / e.total)) });
      },
    })
      .then(({ data }) => patch(id, { progress: 100, status: "completed", serverId: data.id }))
      .catch((err) =>
        patch(id, { status: "failed", error: err.response?.data?.error || "Server not reachable" })
      );
    return id;
  };

  const removeDocument = (id) => {
    const found = documents.find((d) => d.id === id);
    if (found?.serverId) axios.delete(`${API}/files/${found.serverId}`).catch(() => {});
    if (found?.file && found.url) URL.revokeObjectURL(found.url);
    setDocuments((current) => current.filter((d) => d.id !== id));
  };

  const value = useMemo(() => ({ documents, addDocument, removeDocument }), [documents]);
  return <DocumentContext.Provider value={value}>{children}</DocumentContext.Provider>;
}

export function useDocuments() {
  const context = useContext(DocumentContext);
  if (!context) throw new Error("useDocuments must be used inside DocumentProvider");
  return context;
}