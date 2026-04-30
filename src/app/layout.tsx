import type { Metadata } from "next";

// Root layout exists only so Next can render the [locale] segment.
// It must NOT include <html>/<body> — those are produced by the locale layout
// so the dir/lang attributes match the requested locale.
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://tonimashiah.co.il"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
