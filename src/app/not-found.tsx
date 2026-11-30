import Link from "next/link";
import RedirectToParent from "@/components/nav/redirect-to-parent";

// Any page that doesn't exist (unknown URL, or a page that called notFound()) returns
// a 404 and sends the visitor one level up in the browser (see RedirectToParent).
// Kept static: no headers()/cookies() here, or every route becomes dynamic.
export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-32 text-center">
      <RedirectToParent />
      <h1 className="text-2xl font-bold text-gray-900">This page isn&apos;t available</h1>
      <p className="mt-3 text-gray-600">Taking you to the nearest page…</p>
      <Link href="/" className="mt-6 inline-block bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700">
        Go to the home page
      </Link>
    </div>
  );
}
