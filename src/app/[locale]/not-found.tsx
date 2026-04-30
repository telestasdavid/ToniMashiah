import Link from "next/link";

// Note: not-found.tsx in Next 15 app router does NOT receive params reliably.
// We render a bilingual fallback.
export default function NotFound() {
  return (
    <div className="container-wide pb-24 pt-16">
      <p className="font-display text-6xl font-bold text-caramel">404</p>
      <h1 className="mt-2 font-display text-3xl font-bold text-cocoa">
        הדף נעלם בתנור / This page slipped out of the oven
      </h1>
      <p className="mt-2 max-w-prose text-cocoa-soft">
        חזרו לבית ונמצא לכם משהו טעים — Try the homepage instead.
      </p>
      <div className="mt-8 flex gap-3">
        <Link href="/he" className="btn-primary">בית</Link>
        <Link href="/en" className="btn-ghost">Home</Link>
      </div>
    </div>
  );
}
