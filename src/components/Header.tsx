function Header() {
  return (
    <header className="glass-card px-6 py-4 w-full md:w-[80%] mx-auto rounded-2xl flex flex-col md:flex-row items-center justify-between mb-8 shadow-2xl shadow-indigo-500/5">
      <div className="flex items-center gap-3">
        {/* Subtle Icon or Logo mark */}
        <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-accent to-violet-600 flex items-center justify-center shadow-lg shadow-accent/20">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <h1 className="font-bold text-2xl tracking-tight glow-text">
          InstaShare
        </h1>
      </div>
      <p className="font-medium text-sm text-[var(--foreground)]/60 mt-2 md:mt-0 bg-[var(--background)]/50 px-4 py-1.5 rounded-full border border-[var(--border)]">
        Share your files instantly.
      </p>
    </header>
  );
}

export default Header;
