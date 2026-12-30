import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-5 pt-20">
      <h1>This page does not exist</h1>
      <p className="mt-4 text-lg">The address may be mistyped, or the page may have moved.</p>
      <Link href="/dashboard" className="btn btn-solid mt-6">
        Go to today&apos;s lesson
      </Link>
    </div>
  );
}
