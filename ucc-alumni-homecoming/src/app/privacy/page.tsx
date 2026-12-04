import Link from "next/link";
export const metadata = {
  title: "Privacy Policy | UCC Alumni Homecoming 2027",
  description:
    "Learn how UCC Alumni Homecoming 2027 collects, uses, and protects your personal information.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-4 py-12 text-gray-800">
      <div className="mx-auto max-w-4xl rounded-2xl bg-white p-6 shadow-sm sm:p-10">
        <Link
  href="/"
  className="text-sm font-medium text-blue-700 hover:underline"
>
  ← Back to Home
</Link>

        <h1 className="mt-6 text-3xl font-bold text-gray-900">
          Privacy Policy
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          UCC Alumni Homecoming 2027
        </p>

        <p className="mt-6 text-sm text-gray-500">
          Last updated: December 4, 2026
        </p>

        <section className="mt-8 space-y-4">
          <h2 className="text-xl font-semibold">1. Introduction</h2>
          <p>
            UCC Alumni Homecoming 2027 respects your privacy and is committed
            to protecting the personal information you provide when using
            this website.
          </p>
          <p>
            This policy explains what information we collect, how we use it,
            and how we handle and protect your information.
          </p>
        </section>

        <section className="mt-8 space-y-4">
          <h2 className="text-xl font-semibold">
            2. Information We Collect
          </h2>
          <p>
            When you register for the event or use our website, we may collect
            the following information:
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li>Full name and nickname</li>
            <li>Batch year and school level</li>
            <li>Birthday and address</li>
            <li>Contact number and email address</li>
            <li>Facebook profile link, if provided</li>
            <li>Work or occupation information, if provided</li>
            <li>Attendee classification, such as alumni or former school personnel</li>
            <li>Names of registered companions</li>
            <li>Payment reference numbers and uploaded payment proof</li>
            <li>Registration, payment, and attendance records</li>
          </ul>
          <p>
            If you sign in using Google, we may receive basic account
            information permitted by your Google authorization, such as your
            name, email address, and profile information.
          </p>
        </section>

        <section className="mt-8 space-y-4">
          <h2 className="text-xl font-semibold">
            3. How We Use Your Information
          </h2>
          <p>We use the collected information for purposes such as:</p>
          <ul className="list-disc space-y-2 pl-6">
            <li>Processing and managing event registrations.</li>
            <li>Identifying registered attendees.</li>
            <li>Managing companion registrations.</li>
            <li>Verifying submitted payments.</li>
            <li>Recording event attendance and check-ins.</li>
            <li>Communicating important event announcements.</li>
            <li>Preparing event reports and administrative records.</li>
            <li>Maintaining the security and proper operation of the website.</li>
          </ul>
        </section>

        <section className="mt-8 space-y-4">
          <h2 className="text-xl font-semibold">
            4. Payment Information
          </h2>
          <p>
            For digital payment verification, the website may collect your
            payment method, reference number, and uploaded proof of payment.
          </p>
          <p>
            Payment proofs are stored in private file storage and are intended
            to be accessible only through authorized administrative processes.
          </p>
          <p>
            The website does not ask you to submit your Google password,
            banking password, or GCash MPIN.
          </p>
        </section>

        <section className="mt-8 space-y-4">
          <h2 className="text-xl font-semibold">
            5. Information Sharing
          </h2>
          <p>
            Your information may be accessed by authorized UCC Alumni
            Homecoming organizers for registration management, payment
            verification, attendance monitoring, and other legitimate event
            administration purposes.
          </p>
          <p>
            We also use third-party services to operate the website, including
            Google for authentication, MongoDB Atlas for database services,
            and Vercel for website hosting and file storage.
            These services process information as necessary to provide their
            respective services and are subject to their own privacy policies.
          </p>
          <p>
            We do not intend to sell your personal information to third
            parties.
          </p>
        </section>

        <section className="mt-8 space-y-4">
          <h2 className="text-xl font-semibold">
            6. Data Storage and Security
          </h2>
          <p>
            We use technical and organizational measures intended to protect
            personal information against unauthorized access, disclosure,
            alteration, or destruction.
          </p>
          <p>
            Access to administrative functions and payment records is
            restricted to authorized accounts. However, no website or
            electronic storage system can guarantee absolute security.
          </p>
        </section>

        <section className="mt-8 space-y-4">
          <h2 className="text-xl font-semibold">
            7. Data Retention
          </h2>
          <p>
            Personal information may be retained for as long as necessary
            to manage the event, maintain administrative and financial
            records, resolve concerns, and comply with applicable legal
            obligations.
          </p>
          <p>
            Information that is no longer necessary may be securely deleted
            or disposed of in accordance with applicable requirements and
            the organizers retention practices.
          </p>
        </section>

        <section className="mt-8 space-y-4">
          <h2 className="text-xl font-semibold">
            8. Your Privacy Rights
          </h2>
          <p>
            Subject to applicable Philippine data privacy laws, you may have
            the right to:
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li>Be informed about how your personal information is used.</li>
            <li>Request access to your personal information.</li>
            <li>Request correction of inaccurate information.</li>
            <li>Request deletion or blocking when legally applicable.</li>
            <li>Raise concerns about the handling of your information.</li>
          </ul>
          <p>
            To make a privacy-related request, contact the organizers using
            the email address below.
          </p>
        </section>

        <section className="mt-8 space-y-4">
          <h2 className="text-xl font-semibold">
            9. Changes to This Policy
          </h2>
          <p>
            We may update this Privacy Policy when necessary. Any updates
            will be published on this page with a revised update date.
          </p>
        </section>

        <section className="mt-8 space-y-4">
          <h2 className="text-xl font-semibold">10. Contact Us</h2>
          <p>
            For questions, concerns, or requests regarding this Privacy
            Policy or your personal information, contact:
          </p>
          <p className="font-medium">
            UCC Alumni Homecoming 2027 Organizers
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
