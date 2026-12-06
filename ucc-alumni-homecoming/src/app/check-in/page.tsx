
import Link from "next/link";

export default function CheckInPage() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-[#F8F1DF] px-4 py-12">
      <section className="w-full max-w-lg rounded-2xl bg-white p-8 text-center shadow-lg">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#064B36]">
          <span className="text-3xl text-[#D6A84B]">✓</span>
        </div>

        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#D6A84B]">
          UCC Alumni Homecoming 2027
        </p>

        <h1 className="mt-3 font-serif text-3xl font-bold text-[#064B36]">
          Event Check-in
        </h1>

        <p className="mt-5 text-gray-600">
          Online check-in is currently closed.
        </p>

        <p className="mt-2 text-sm text-gray-500">
          Please wait for further instructions from the organizing committee.
        </p>

        <Link
          href="/"
          className="mt-7 inline-block rounded-lg bg-[#064B36] px-6 py-3 font-semibold text-white transition hover:bg-[#083C2D]"
        >
          Return to Home
        </Link>
      </section>
    </main>
  );
}
