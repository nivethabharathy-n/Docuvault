import { createContext, useContext, useMemo, useState } from "react";

const DocumentContext = createContext(null);
export const ALLOWED_TYPES = ["application/pdf", "image/png", "image/jpeg"];
export const MAX_FILE_SIZE = 10 * 1024 * 1024;

export function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function validateFile(file) {
  if (!ALLOWED_TYPES.includes(file.type)) {
    return "Unsupported format. Choose a PDF, Image, Word, Excel or TXT.";
  }
  if (file.size > MAX_FILE_SIZE) {
    return "File is larger than the 10 MB limit.";
  }
  if (file.size === 0) return "This file is empty.";
  return "";
}

export function DocumentProvider({ children }) {
  const [documents, setDocuments] = useState([]);

  const addDocument = (file) => {
    const item = {
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      name: file.name,
      size: file.size,
      type: file.type,
      file,
      url: URL.createObjectURL(file),
      status: "uploading",
      progress: 0,
      createdAt: new Date(),
    };
    setDocuments((current) => [item, ...current]);
    let progress = 0;
    const timer = setInterval(() => {
      progress += 10 + Math.floor(Math.random() * 18);
      if (progress >= 100) {
        progress = 100;
        clearInterval(timer);
        setDocuments((current) => current.map((doc) =>
          doc.id === item.id ? { ...doc, progress: 100, status: "completed" } : doc
        ));
      } else {
        setDocuments((current) => current.map((doc) =>
          doc.id === item.id ? { ...doc, progress } : doc
        ));
      }
    }, 250);
    return item.id;
  };

  const removeDocument = (id) => {
    setDocuments((current) => {
      const found = current.find((doc) => doc.id === id);
      if (found?.url) URL.revokeObjectURL(found.url);
      return current.filter((doc) => doc.id !== id);
    });
  };

  const value = useMemo(() => ({ documents, addDocument, removeDocument }), [documents]);
  return <DocumentContext.Provider value={value}>{children}</DocumentContext.Provider>;
}

export function useDocuments() {
  const context = useContext(DocumentContext);
  if (!context) throw new Error("useDocuments must be used inside DocumentProvider");
  return context;
}