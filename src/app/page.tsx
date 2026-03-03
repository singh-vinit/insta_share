"use client";
import Header from "@/components/Header";
import FileUpload from "@/components/FileUpload";
import Feature from "@/components/Feature";
import Modal from "@/components/Modal";
import { useState, useEffect } from "react";

export default function Home() {
  const [url, setUrl] = useState("");
  const [qrUrl, setQrUrl] = useState("");
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[var(--background)] text-[var(--foreground)] bg-noise">
      {/* Background Blobs Layer */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-indigo-600/10 blur-[120px] animate-float pointer-events-none" />
      <div className="absolute top-[20%] right-[-5%] w-[600px] h-[600px] rounded-full bg-violet-600/10 blur-[140px] animate-float-delayed pointer-events-none" />
      <div className="absolute bottom-[-20%] left-[20%] w-[700px] h-[700px] rounded-full bg-blue-600/10 blur-[150px] animate-float pointer-events-none" />

      {/* Hero Radial Glow */}
      <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-indigo-500/5 blur-[100px] rounded-full pointer-events-none block" />

      <div className="relative z-10 flex flex-col min-h-screen max-w-7xl mx-auto px-6 py-6 lg:px-12">
        <Header />

        {open ? (
          <div className="flex-1 flex items-center justify-center">
            <Modal url={url} qrUrl={qrUrl} setOpen={setOpen} />
          </div>
        ) : (
          <main className="flex-1 w-full max-w-6xl mx-auto py-16 lg:py-24 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20">
            {/* Left Column: Headlines & Features */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center">
              <Feature />
            </div>

            {/* Right Column: Upload Card */}
            <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
              <FileUpload setUrl={setUrl} setQrUrl={setQrUrl} setOpen={setOpen} />
            </div>
          </main>
        )}
      </div>
    </div>
  );
}

