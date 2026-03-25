function LoadingScreen() {
  return (
    <main className="flex h-screen items-center justify-center bg-slate-100 dark:bg-slate-950">
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          <img src="/favicon.svg" alt="Mavin logo" className="h-16 w-16 animate-spin-slow" />
          <div className="absolute inset-0 rounded-2xl border-2 border-indigo-400/60 animate-ping" />
        </div>
        <p className="text-sm font-medium text-slate-600 dark:text-slate-300">Loading Mavin...</p>
      </div>
    </main>
  );
}

export default LoadingScreen;
