export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#070816] px-6 py-24 text-white md:px-16">
      <div className="mx-auto max-w-3xl">
        <a href="/" className="text-cyan-300">
          ← Back to Beddr
        </a>

        <h1 className="mt-10 text-5xl font-black">Terms of Service</h1>

        <p className="mt-6 text-white/60">Last updated: June 17, 2026</p>

        <div className="mt-10 space-y-6 leading-8 text-white/75">
          <p>
            These Terms of Service should describe the rules for using Beddr,
            including acceptable use, accounts, limitations of liability, and
            changes to the service.
          </p>

          <h2 className="text-2xl font-bold text-white">Use of Beddr</h2>
          <p>
            Users agree to use Beddr responsibly and not misuse the service,
            interfere with other users, or attempt to compromise the app.
          </p>

          <h2 className="text-2xl font-bold text-white">Accounts</h2>
          <p>
            Explain how accounts work, what users are responsible for, and how
            users may contact you about account issues.
          </p>

          <h2 className="text-2xl font-bold text-white">Contact</h2>
          <p>
            For questions about these terms, contact: maogpt74@gmail.com
          </p>
        </div>
      </div>
    </main>
  );
}