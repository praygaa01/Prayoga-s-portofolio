"use client";

export default function ErrorPage() {
  return (
    <main id="main" className="shell grid min-h-[75svh] content-center pt-24">
      <h1 className="display text-[clamp(2.75rem,8vw,7rem)]">This page did not load.</h1>
      <p className="mt-6 max-w-[48ch] text-lg text-muted">Something failed while showing it. Loading it again usually helps.</p>
      <p className="mt-8">
        <button type="button" onClick={() => window.location.reload()} className="btn bg-lime text-ink hover:bg-paper">
          Load again
        </button>
      </p>
    </main>
  );
}
