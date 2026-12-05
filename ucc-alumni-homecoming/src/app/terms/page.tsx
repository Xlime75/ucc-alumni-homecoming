import Link from "next/link";
export const metadata = {
  title: "Terms of Service | UCC Alumni Homecoming 2027",
  description:
    "Read the terms and conditions for using the UCC Alumni Homecoming 2027 website.",
};

export default function TermsOfServicePage() {
  return (
    <main className="min-h-screen bg-gray-50 px-4 py-12 text-gray-800">
      <div className="mx-auto max-w-4xl rounded-2xl bg-white p-6 shadow-sm sm:p-10">
       <Link href="/" className="text-sm font-medium text-blue-700 hover:underline">
  ← Back to Home
    </Link>

        <h1 className="mt-6 text-3xl font-bold text-gray-900">
          Terms of Service
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          UCC Alumni Homecoming 2027
        </p>

        <p className="mt-6 text-sm text-gray-500">
          Last updated: December 4, 2026
        </p>

        <section className="mt-8 space-y-4">
          <h2 className="text-xl font-semibold">1. Acceptance of Terms</h2>
          <p>
            By accessing or using the UCC Alumni Homecoming 2027 website,
            you agree to follow these Terms of Service and applicable laws
            and regulations.
          </p>
          <p>
            If you do not agree with these terms, please do not use the
            website.
          </p>
        </section>

        <section className="mt-8 space-y-4">
          <h2 className="text-xl font-semibold">
            2. Website Purpose
          </h2>
          <p>
            This website is designed to support the UCC Alumni Homecoming
            2027 event, including:
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li>Online event registration.</li>
            <li>Companion registration.</li>
            <li>Payment submission and verification.</li>
            <li>Event attendance and check-in.</li>
            <li>Administrative management and reporting.</li>
          </ul>
        </section>

        <section className="mt-8 space-y-4">
          <h2 className="text-xl font-semibold">
            3. User Responsibilities
          </h2>
          <p>By using this website, you agree to:</p>
          <ul className="list-disc space-y-2 pl-6">
            <li>Provide accurate and truthful registration information.</li>
            <li>Use an email address that you can access.</li>
            <li>Submit valid payment details and proof when applicable.</li>
            <li>Provide accurate information for registered companions.</li>
            <li>Keep your Google account secure.</li>
            <li>Use the website only for legitimate event-related purposes.</li>
            <li>Not attempt to access restricted administrative functions.</li>
            <li>Not interfere with or misuse the website or its services.</li>
          </ul>
        </section>

        <section className="mt-8 space-y-4">
          <h2 className="text-xl font-semibold">
            4. Registration
          </h2>
          <p>
            Submitting a registration form does not automatically mean that
            the registration or payment has been approved.
          </p>
          <p>
            Registration details may be reviewed by authorized organizers.
            Users are responsible for checking their registration status
            and following official event instructions.
          </p>
          <p>
            The organizers may review, correct, or reject registrations
            containing incomplete, inaccurate, duplicate, or misleading
            information.
          </p>
        </section>

        <section className="mt-8 space-y-4">
          <h2 className="text-xl font-semibold">
            5. Payments
          </h2>
          <p>
            The applicable registration fee and available payment methods
            will be displayed on the website or communicated through
            official event announcements.
          </p>
          <p>
            Digital payments may require a reference number and proof of
            payment. Submission of payment proof does not mean that a
            payment has already been verified.
          </p>
          <p>
            Payments are subject to review by authorized organizers.
            Users should contact the organizers regarding payment
            discrepancies, corrections, or refund concerns.
          </p>
        </section>

        <section className="mt-8 space-y-4">
          <h2 className="text-xl font-semibold">
            6. Google Sign-In and Account Access
          </h2>
          <p>
            The website uses Google authentication to allow users to sign
            in. Users are responsible for maintaining the security of
            their Google accounts.
          </p>
          <p>
            Administrative access is restricted to accounts authorized
            by the event organizers. Signing in does not automatically
            grant administrative privileges.
          </p>
        </section>

        <section className="mt-8 space-y-4">
          <h2 className="text-xl font-semibold">
            7. Attendance and Check-In
          </h2>
          <p>
            Event check-in may be performed through the website&apos;s QR-based
            or manual attendance features, subject to the organizers&apos;
            procedures and system availability.
          </p>
          <p>
            Each attendee is responsible for following the event check-in
            instructions. Attendance records may be maintained for
            administrative and reporting purposes.
          </p>
        </section>

        <section className="mt-8 space-y-4">
          <h2 className="text-xl font-semibold">
            8. Privacy
          </h2>
          <p>
            Your use of this website is also governed by our Privacy Policy,
            which explains how personal information is collected, used,
            stored, and protected.
          </p>
          <a
            href="/privacy"
            className="font-medium text-blue-700 hover:underline"
          >
            Read our Privacy Policy →
          </a>
        </section>

        <section className="mt-8 space-y-4">
          <h2 className="text-xl font-semibold">
            9. Website Availability
          </h2>
          <p>
            We aim to keep the website available and functioning properly.
            However, temporary interruptions may occur due to maintenance,
            technical issues, connectivity problems, or third-party service
            interruptions.
          </p>
          <p>
            The organizers may modify, suspend, or discontinue website
            features when necessary.
          </p>
        </section>

        <section className="mt-8 space-y-4">
          <h2 className="text-xl font-semibold">
            10. Changes to These Terms
          </h2>
          <p>
            The organizers may update these Terms of Service when necessary.
            Updated terms will be published on this page.
          </p>
          <p>
            Continued use of the website after changes are published
            constitutes acceptance of the updated terms, to the extent
            permitted by applicable law.
          </p>
        </section>

        <section className="mt-8 space-y-4">
          <h2 className="text-xl font-semibold">11. Contact Us</h2>
          <p>
            For questions or concerns about these terms, contact the
            UCC Alumni Homecoming 2027 organizers:
          </p>
          <a
            href="mailto:uccalumniadmin@gmail.com"
            className="text-blue-700 hover:underline"
          >
            uccalumniadmin@gmail.com
          </a>
        </section>

        <div className="mt-12 border-t pt-6 text-center text-sm text-gray-500">
          © 2027 UCC Alumni Homecoming. All rights reserved.
        </div>
      </div>
    </main>
  );
}
