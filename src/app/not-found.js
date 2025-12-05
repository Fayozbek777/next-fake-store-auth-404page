"use client";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] font-sans flex flex-col items-center justify-center p-8">
      <div className="max-w-2xl text-center">
        <div className="relative mb-12">
          <div className="text-8xl md:text-9xl font-black opacity-90 tracking-tighter leading-none">
            404
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[var(--background)] px-6 py-2 text-2xl font-semibold whitespace-nowrap">
            Page not found
          </div>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
          Lost in the digital space
        </h1>

        <p className="text-lg md:text-xl mb-10 opacity-80 leading-relaxed">
          This page seems to have vanished into the void. It might have been
          moved, deleted, or never existed in the first place.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <a
            href="/"
            className="px-8 py-3.5 bg-[var(--foreground)] text-[var(--background)] font-semibold rounded-lg border-2 border-[var(--foreground)] transition-all duration-200 hover:bg-[var(--background)] hover:text-[var(--foreground)] text-center"
          >
            Return to homepage
          </a>

          <button
            onClick={() => window.history.back()}
            className="px-8 py-3.5 bg-transparent text-[var(--foreground)] font-semibold rounded-lg border-2 border-[var(--foreground)] opacity-70 transition-all duration-200 hover:opacity-100 hover:bg-[var(--foreground)]/5"
          >
            Go back
          </button>
        </div>
        <div className="pt-8 mt-8 border-t border-[var(--foreground)]/10 text-sm opacity-60">
          <p className="md:text-base">
            Error 404 • Not Found • {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </div>
  );
}
