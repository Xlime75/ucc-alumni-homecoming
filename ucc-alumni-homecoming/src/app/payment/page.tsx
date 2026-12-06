import Link from "next/link";

export default function PaymentPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-10">
      <section className="w-full max-w-lg rounded-xl border bg-white p-8 text-center shadow-sm">
        <h1 className="text-2xl font-bold text-gray-900">
          Payment Portal
        </h1>

        <p className="mt-4 text-gray-600">
          Payment submissions are currently closed.
        </p>

        <p className="mt-2 text-sm text-gray-500">
          Please wait for further instructions from the organizing committee.
        </p>

        <Link
          href="/"
          className="mt-6 inline-block rounded-lg bg-blue-700 px-6 py-3 font-medium text-white hover:bg-blue-800"
        >
          Return to Home
        </Link>
      </section>
    </main>
  );
}