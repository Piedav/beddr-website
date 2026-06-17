export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#070816] px-6 py-24 text-white md:px-16">
      <div className="mx-auto max-w-3xl">
        <a href="/" className="text-cyan-300">
          ← Back to Beddr
        </a>

        <h1 className="mt-10 text-5xl font-black">Privacy Policy</h1>

        <p className="mt-6 text-white/60">Last updated: June 17, 2026</p>

        <div className="mt-10 space-y-6 leading-8 text-white/75">
          <p>
            Beddr respects your privacy. This page should explain what data the
            app collects, how it is used, how it is stored, and how users can
            contact you about privacy questions.
          </p>

          <h2 className="text-2xl font-bold text-white">Information We Collect</h2>
          <p>
            Describe account information, focus-session data, device information,
            analytics, and any optional information users provide.
          </p>

          <h2 className="text-2xl font-bold text-white">How We Use Information</h2>
          <p>
            Explain that data is used to operate the app, improve the experience,
            provide progress features, and maintain safety and reliability.
          </p>

          <h2 className="text-2xl font-bold text-white">Contact</h2>
          <p>
            For privacy questions, contact: maogpt74@gmail.com
          </p>
        </div>
      </div>
    </main>
  );
}