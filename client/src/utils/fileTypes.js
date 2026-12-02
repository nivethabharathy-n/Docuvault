// src/utils/fileTypes.js
// Single place that defines which file formats the app accepts.

// Maximum allowed size per file, in megabytes.
export const MAX_FILE_SIZE_MB = 10;

// The 5 file-format groups ("5 verifications").
// label -> short badge text, exts -> allowed extensions,
// mimes -> MIME types (used for the file picker filter only)
export const FILE_GROUPS = {
  // 1) PDF documents
  pdf: { label: "PDF", exts: [".pdf"], mimes: ["application/pdf"] },

  // 2) Images: PNG and JPG/JPEG
  image: {
    label: "IMG",
    exts: [".png", ".jpg", ".jpeg"],
    mimes: ["image/png", "image/jpeg"],
  },

  // 3) Word documents: .docx and .doc
  word: {
    label: "DOC",
    exts: [".docx", ".doc"],
    mimes: [
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "application/msword",
    ],
  },

  // 4) Excel spreadsheets (.xlsx)
  excel: {
    label: "XLS",
    exts: [".xlsx"],
    mimes: ["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"],
  },

  // 5) Plain text files (.txt)
  text: { label: "TXT", exts: [".txt"], mimes: ["text/plain"] },
};

// Value for <input accept="...">, so the file picker shows only allowed formats.
export const ACCEPT = Object.values(FILE_GROUPS)
  .flatMap((g) => [...g.exts, ...g.mimes])
  .join(",");

// Finds which group a file belongs to: "pdf" | "image" | "word" |
// "excel" | "text", or null if the format is not allowed.
export function getGroup(name = "") {
  // text after the last dot, lowercased, so ".DOCX" and ".docx" both work
  const ext = "." + name.split(".").pop().toLowerCase();

  // Decide by extension only. The browser's MIME type is unreliable for
  // Word/Excel files (it depends on the Office software installed).
  for (const [key, g] of Object.entries(FILE_GROUPS)) {
    if (g.exts.includes(ext)) return key;
  }
  return null;
}

// Short badge text for a file (PDF, IMG, DOC, XLS, TXT), or "FILE".
export const typeLabel = (name) => FILE_GROUPS[getGroup(name)]?.label || "FILE";