import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center text-center px-4 grid-bg"
      style={{ background: "#0a0a0f" }}>
      <div style={{ animation: "float 6s ease-in-out infinite", fontSize: "6rem" }}>🤖</div>
      <h1 className="text-8xl font-black gradient-text mt-4 mb-2">404</h1>
      <p className="text-2xl font-bold text-white mb-2">Page Not Found</p>
      <p className="text-snetch-muted mb-8 max-w-md">
        S.N.E.T.C.H couldn&apos;t locate this page. It might have been moved or doesn&apos;t exist.
      </p>
      <div className="flex gap-3">
        <Link href="/"        className="btn-primary">← Go Home</Link>
        <Link href="/problems" className="btn-outline">Browse Problems</Link>
      </div>
    </main>
  );
}
