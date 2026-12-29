import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="shell grid min-h-[75svh] content-center pt-24">
      <h1 className="display text-[clamp(2.75rem,8vw,7rem)]">This page is not here.</h1>
      <p className="mt-6 max-w-[48ch] text-lg text-muted">The link may be old, or the project may have a new name.</p>
      <p className="mt-8">
        <Link href="/#work" className="btn bg-lime text-ink hover:bg-paper">
          See all projects
        </Link>
      </p>
    </main>
  );
}
