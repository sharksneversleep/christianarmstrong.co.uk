import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPolicy() {
  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-16 leading-7">
      <Link href="/" className="text-sm text-neutral-500 hover:underline">← Home</Link>
      <h1 className="mb-6 mt-4 text-3xl font-bold">Privacy Policy</h1>
      <p className="mb-4">
        I will not sell, distribute or share information about you, or how you use this site, without your consent
        unless the law requires or allows it.
      </p>
      <p className="mb-4">This site does not use cookies or analytics.</p>
      <p>This site links to other sites, which this policy does not cover.</p>
    </main>
  );
}
