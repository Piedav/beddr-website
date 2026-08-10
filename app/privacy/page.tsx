export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#070816] px-6 py-24 text-white md:px-16">
      <div className="mx-auto max-w-3xl">
        <a href="/" className="text-cyan-300">
          ← Back to Beddr
        </a>

        <h1 className="mt-10 text-5xl font-black">Privacy Policy</h1>

        <p className="mt-6 text-white/60">Last updated: August 10, 2026</p>

        <div className="mt-10 space-y-6 leading-8 text-white/75">
          <p>
            This Privacy Policy explains how Beddr (&ldquo;Beddr,&rdquo;
            &ldquo;we,&rdquo; &ldquo;us&rdquo;) collects, uses, shares, and
            protects information when you use the Beddr mobile application
            (the &ldquo;App&rdquo;). By creating an account or using the App,
            you agree to the practices described here.
          </p>

          <h2 className="text-2xl font-bold text-white">Who Operates Beddr</h2>
          <p>
            Beddr is published on the Apple App Store by Helen Mao and operated
            by David Mao, who is responsible for the App&rsquo;s data practices
            described in this policy. You can reach us at the contact
            information at the bottom of this page.
          </p>

          <h2 className="text-2xl font-bold text-white">Information We Collect</h2>

          <h3 className="text-lg font-semibold text-white">Account information</h3>
          <p>
            When you sign in with Google or Apple, we receive your name,
            email address, and a unique account identifier from that
            provider. We use this to create and secure your Beddr account
            through Firebase Authentication. We do not receive or store your
            Google or Apple password.
          </p>

          <h3 className="text-lg font-semibold text-white">Focus &amp; activity data</h3>
          <p>
            We record when you start and end focus (&ldquo;lock-in&rdquo;)
            sessions, and use this to calculate your lifetime, weekly, and
            daily focused time. If you join a competition, we store your
            participation, progress, and ranking within that competition.
          </p>

          <h3 className="text-lg font-semibold text-white">Screen Time / app-blocking permissions</h3>
          <p>
            If you choose to block specific apps, categories, or websites
            during a focus session, Beddr uses Apple&rsquo;s Family Controls
            and Screen Time frameworks to do so. Apple&rsquo;s system is
            designed so that the specific identity of the apps and websites
            you select is never disclosed to us — we receive and store only
            an opaque, Apple-generated selection token, which we use solely
            to reapply your chosen restrictions on future sessions. We
            cannot see which individual apps or sites you have selected.
          </p>

          <h3 className="text-lg font-semibold text-white">Social &amp; friends features</h3>
          <p>
            If you choose to use Beddr&rsquo;s social features, we collect
            and store:
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              A friend code associated with your account, and records of
              friend requests you send or receive and friendships you form;
            </li>
            <li>
              Whether your display name is discoverable to other users via
              search, based on your own privacy setting;
            </li>
            <li>
              Your approximate online/last-active status, if you have
              enabled that setting, visible only to your confirmed friends;
            </li>
            <li>
              Your membership in a shared &ldquo;lock-in&rdquo; group
              session, which is visible in real time to the other members of
              that same session;
            </li>
            <li>
              Your companion&rsquo;s selected color, visible to other
              members of a shared lock-in session; and
            </li>
            <li>
              If you enable the optional &ldquo;share sparkle level&rdquo;
              setting, a single computed value representing your current
              day&rsquo;s focus progress, visible to people you are actively
              locked in with. We do not share your underlying session
              history with friends — only this single computed value, and
              only while the setting is enabled.
            </li>
          </ul>
          <p>
            Each of these is controlled by a setting you can change at any
            time in Profile &gt; Friends &amp; Privacy.
          </p>

          <h2 className="text-2xl font-bold text-white">How We Use Information</h2>
          <p>
            We use the information above to: operate and provide the App&rsquo;s
            core features; sync your progress and companion in real time
            across your devices and, where applicable, with friends and
            competition participants; enable competitions and group lock-in
            sessions; maintain the security, integrity, and reliability of
            the App; and communicate with you about your account when
            necessary. We do not use your data to serve third-party
            advertising.
          </p>

          <h2 className="text-2xl font-bold text-white">How Information Is Shared</h2>
          <p>
            We do not sell or rent your personal information. Information is
            shared only in the following circumstances:
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              <strong>With other users, as controlled by your settings and
              actions</strong> — for example, a confirmed friend may see
              your name and, if you&rsquo;ve enabled the relevant setting,
              your online status or sparkle level; participants in a
              competition you join can see your display name and ranking;
              members of a lock-in group session you join can see your
              companion in real time.
            </li>
            <li>
              <strong>With service providers</strong> who process data on
              our behalf, namely Google (Firebase Authentication and
              Firestore, for account sign-in and data storage) and Apple
              (Sign in with Apple, and the Family Controls / Screen Time
              frameworks described above).
            </li>
            <li>
              <strong>When required by law</strong>, or to protect the
              rights, safety, or property of Beddr, our users, or the
              public.
            </li>
          </ul>

          <h2 className="text-2xl font-bold text-white">Data Retention &amp; Deletion</h2>
          <p>
            We retain your information for as long as your account is
            active. You may permanently delete your account at any time from
            Profile &gt; Delete Account. Doing so removes your profile,
            friend connections and requests, friend code, and pending
            lock-in invites. Some competition records may be retained in
            aggregated or anonymized form that does not identify you.
          </p>

          <h2 className="text-2xl font-bold text-white">Data Security</h2>
          <p>
            We use industry-standard safeguards, including Firebase security
            rules that restrict who can read or write each piece of data, to
            protect your information. No method of electronic storage or
            transmission is completely secure, and we cannot guarantee
            absolute security.
          </p>

          <h2 className="text-2xl font-bold text-white">Children&rsquo;s Privacy</h2>
          <p>
            Beddr is not directed to, and does not knowingly collect
            information from, children under 13. If we learn that we have
            collected information from a child under 13, we will delete it
            promptly. Contact us if you believe this has occurred.
          </p>

          <h2 className="text-2xl font-bold text-white">Your Choices</h2>
          <p>
            You control your own visibility through the privacy settings in
            Profile &gt; Friends &amp; Privacy (online status, accepting
            invites, search discoverability, and sparkle-level sharing), can
            unfriend anyone at any time, and can delete your account and
            associated data at any time as described above. You may contact
            us at any time with questions about the data we hold about you.
          </p>

          <h2 className="text-2xl font-bold text-white">International Users</h2>
          <p>
            Beddr is operated from, and your information is processed and
            stored on, servers located in the United States via our service
            providers. By using the App, you consent to this transfer and
            processing.
          </p>

          <h2 className="text-2xl font-bold text-white">Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. We will
            update the &ldquo;Last updated&rdquo; date above when we do, and
            for material changes we will make reasonable efforts to notify
            you within the App. Continued use of the App after a change
            takes effect constitutes acceptance of the updated policy.
          </p>

          <h2 className="text-2xl font-bold text-white">Relationship to Our Terms of Service</h2>
          <p>
            This Privacy Policy describes only our data practices. Your use
            of the App is also governed by our Terms of Service, which
            include additional disclaimers and limitations.
          </p>

          <h2 className="text-2xl font-bold text-white">Contact</h2>
          <p>
            For privacy questions or requests, contact us at:{' '}
            beddr.team@gmail.com
          </p>
        </div>
      </div>
    </main>
  );
}
