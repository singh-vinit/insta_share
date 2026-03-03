"use client";
import React, { useState, useRef, SetStateAction } from "react";
import JSZip from "jszip";
import { supabase } from "@/utils/supabaseClient";
import { generateQr } from "@/utils/generateQr";
import Loader from "./Loader";

// SVGs
const CloudUploadIcon = () => (
  <svg
    className="w-16 h-16 text-indigo-400 group-hover:text-accent transition-colors duration-300"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M12 2C8.13 2 5 5.13 5 9c0 0.17 0.01 0.34 0.02 0.51C2.7 9.87 1 12.01 1 14.5 1 17.54 3.46 20 6.5 20h11.4C20.69 20 23 17.69 23 14.86c0-2.61-1.94-4.78-4.47-5.11C18.17 6.43 15.35 2 12 2zm0 4c2.19 0 4.07 1.48 4.75 3.51h1.16C19.68 9.51 21 11.02 21 12.86c0 1.73-1.41 3.14-3.14 3.14H6.5C4.57 16 3 14.43 3 12.5c0-1.89 1.5-3.41 3.39-3.49h1.17C8.15 7.22 9.94 6 12 6z" />
    <path d="M11 11v-3h2v3h3l-4 4-4-4h3z" />
  </svg>
);

export const CancelIcon = () => (
  <svg
    className="h-5 w-5"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    width="24"
    height="24"
    color="currentColor"
    fill="none"
  >
    <path
      d="M19.0005 4.99988L5.00049 18.9999M5.00049 4.99988L19.0005 18.9999"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ZipIcon = () => (
  <svg
    className="w-10 h-10 text-indigo-400"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
  >
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
      d="M9 13h2m-2-4h2m-2-4h2M5 3h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
      d="M13 3v4h4" />
  </svg>
);

interface Props {
  setUrl: React.Dispatch<SetStateAction<string>>;
  setQrUrl: React.Dispatch<SetStateAction<string>>;
  setOpen: React.Dispatch<SetStateAction<boolean>>;
}

function FileUpload({ setUrl, setQrUrl, setOpen }: Props) {
  const [files, setFiles] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const hasFiles = files.length > 0;

  function addFiles(incoming: FileList | null) {
    if (!incoming) return;
    const arr = Array.from(incoming);
    setFiles((prev) => {
      const existing = new Set(prev.map((f) => f.name + f.size));
      const fresh = arr.filter((f) => !existing.has(f.name + f.size));
      return [...prev, ...fresh];
    });
  }

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    addFiles(e.target.files);
    // reset input so same files can be re-selected
    e.target.value = "";
  }

  function removeFile(index: number) {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  }

  function handleDragOver(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setIsDragging(true);
  }

  function handleDragLeave(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setIsDragging(false);
  }

  function handleDrop(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setIsDragging(false);
    addFiles(e.dataTransfer.files);
  }

  async function handleUpload() {
    if (files.length === 0) return;
    setUploading(true);

    try {
      // Bundle all files into a ZIP
      const zip = new JSZip();
      for (const f of files) {
        zip.file(f.name, f);
      }
      const zipBlob = await zip.generateAsync({ type: "blob" });

      const timestamp = Date.now();
      const zipName =
        files.length === 1
          ? `${timestamp}-${files[0].name}.zip`
          : `${timestamp}-files-${files.length}.zip`;

      const { error } = await supabase.storage
        .from("file")
        .upload(zipName, zipBlob, { contentType: "application/zip" });

      if (error) {
        alert("Upload failed. Please try again.");
        console.error(error);
        setUploading(false);
        return;
      }

      const { data } = supabase.storage.from("file").getPublicUrl(zipName);

      const res = await fetch("/api/short_url", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ originalUrl: data.publicUrl, filePath: zipName }),
      });

      const result: { short_url: string } = await res.json();
      const qr = await generateQr(result.short_url);

      setUrl(result.short_url);
      setQrUrl(qr as string);
      setUploading(false);
      setOpen(true);
    } catch (err) {
      console.error("Unexpected error:", err);
      setUploading(false);
    }
  }

  const formatFileSize = (bytes: number | undefined) => {
    if (!bytes) return "0 KB";
    if (bytes < 1000000) return `${(bytes / 1000).toFixed(1)} KB`;
    return `${(bytes / 1000000).toFixed(2)} MB`;
  };

  const totalSize = files.reduce((acc, f) => acc + f.size, 0);

  return (
    <div className="w-full max-w-md mx-auto flex flex-col items-center">
      <div className="w-full relative shadow-2xl rounded-[32px] group">

        {/* Glow behind card */}
        <div className="absolute -inset-1 bg-gradient-to-br from-indigo-500/40 to-violet-500/40 rounded-[34px] blur-2xl opacity-40 group-hover:opacity-100 transition duration-700" />

        <div className="relative w-full bg-[var(--background)]/80 backdrop-blur-3xl rounded-[32px] border border-white/10 p-4 flex flex-col gap-3 transition-all overflow-hidden z-10 min-h-[240px]">

          <input
            ref={inputRef}
            className="hidden"
            type="file"
            multiple
            disabled={uploading}
            onChange={handleFileChange}
          />

          {/* Drop zone / add more — uses programmatic click for reliable multi-select */}
          <div
            onClick={() => !uploading && inputRef.current?.click()}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`w-full flex flex-col justify-center items-center gap-y-4 rounded-[24px] cursor-pointer transition-all duration-300 border-2 border-dashed py-8
              ${isDragging
                ? "bg-indigo-500/20 border-indigo-400 scale-[0.98]"
                : hasFiles
                  ? "border-white/10 hover:border-indigo-400/50 hover:bg-white/5 bg-black/10 py-4"
                  : "border-white/10 hover:border-indigo-400 hover:bg-white/5 bg-black/20"
              }`}
          >
            <div className={`p-4 rounded-full transition-all duration-300 ${isDragging ? "scale-110 bg-indigo-500/30 shadow-[0_0_50px_rgba(99,102,241,0.5)]" : "bg-white/5"}`}>
              <CloudUploadIcon />
            </div>
            {!hasFiles ? (
              <div className="text-center space-y-1 px-8">
                <p className="text-xl text-[var(--foreground)] font-semibold tracking-tight">
                  Drag &amp; Drop
                </p>
                <p className="text-sm text-[var(--foreground)]/50 font-medium">
                  your files here, or <span className="text-indigo-400">browse</span>
                </p>
              </div>
            ) : (
              <p className="text-xs text-indigo-400 font-semibold tracking-wide">
                + Add more files
              </p>
            )}
          </div>

          {/* File list */}
          {hasFiles && (
            <div className="flex flex-col gap-2 animate-in fade-in duration-200">
              {/* Summary header */}
              <div className="flex items-center justify-between px-1">
                <div className="flex items-center gap-2">
                  <ZipIcon />
                  <div>
                    <p className="text-sm font-semibold text-[var(--foreground)]">
                      {files.length} file{files.length > 1 ? "s" : ""} selected
                    </p>
                    <p className="text-xs text-[var(--foreground)]/50">
                      Total: {formatFileSize(totalSize)} → will be zipped
                    </p>
                  </div>
                </div>
                {!uploading && (
                  <button
                    onClick={() => setFiles([])}
                    className="text-xs text-red-400 hover:text-red-300 font-medium transition-colors"
                    title="Clear all"
                  >
                    Clear all
                  </button>
                )}
              </div>

              {/* Scrollable file list */}
              <div className="max-h-36 overflow-y-auto flex flex-col gap-1.5 pr-1 scrollbar-thin">
                {files.map((f, i) => (
                  <div
                    key={`${f.name}-${i}`}
                    className="flex items-center gap-3 bg-white/5 border border-white/5 rounded-xl px-3 py-2 group/item"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0" />
                    <p className="text-xs text-[var(--foreground)]/80 font-medium truncate flex-1">
                      {f.name}
                    </p>
                    <span className="text-[10px] text-[var(--foreground)]/40 shrink-0">
                      {formatFileSize(f.size)}
                    </span>
                    {!uploading && (
                      <button
                        onClick={() => removeFile(i)}
                        className="opacity-0 group-hover/item:opacity-100 text-red-400 hover:text-red-300 transition-all shrink-0 ml-1"
                        title="Remove"
                      >
                        <CancelIcon />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Action area */}
      <div className="mt-6 w-full flex flex-col items-center gap-4">
        {uploading ? (
          <div className="flex flex-col items-center justify-center animate-in fade-in zoom-in duration-300 bg-[var(--background)]/50 backdrop-blur-md border border-[var(--border)] px-8 py-3 rounded-full">
            <Loader />
            <p className="text-sm font-bold tracking-widest uppercase text-accent mt-3 animate-pulse">
              Zipping & Uploading...
            </p>
          </div>
        ) : hasFiles ? (
          <button
            onClick={handleUpload}
            className="w-full max-w-[280px] relative group/btn overflow-hidden bg-gradient-to-r from-indigo-500 to-violet-600 border border-white/10 text-white cursor-pointer px-8 py-4 rounded-[20px] font-bold text-lg hover:-translate-y-1 transition-all duration-300 ease-out shadow-[0_10px_40px_rgba(99,102,241,0.4)] hover:shadow-[0_15px_50px_rgba(139,92,246,0.6)]"
          >
            <span className="relative z-10 flex items-center justify-center gap-2 drop-shadow-md">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5}
                  d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
              Upload as ZIP
            </span>
            <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-[100%] group-hover/btn:translate-x-[100%] transition-transform duration-700 ease-in-out" />
          </button>
        ) : null}
      </div>
    </div>
  );
}

export default FileUpload;
