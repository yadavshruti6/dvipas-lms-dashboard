import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-16 text-center">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">
        Page not found
      </h1>
      <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
        The course or page you are looking for does not exist, or may have
        been moved.
      </p>
      <Link
        href="/"
        className="mt-6 inline-block rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-indigo-600"
      >
        Back to dashboard
      </Link>
    </div>
  );
}
