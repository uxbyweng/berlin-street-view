import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PageIntro } from "@/components/layout/page-intro";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for BERLIN STREET VIEW",
};

// Kleine Hilfskomponenten, damit die Abschnitte einheitlich aussehen
function PolicySection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section>
      <h2 className="text-xl font-semibold">{title}</h2>
      <div className="mt-2 space-y-2">{children}</div>
    </section>
  );
}

function ExternalLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="underline underline-offset-2"
    >
      {children}
    </a>
  );
}

// Welche Daten die App im Browser ablegt – bei Änderungen am Code hier mitpflegen
const BROWSER_STORAGE = [
  {
    name: "authjs.session-token",
    type: "Cookie",
    purpose: "Keeps you signed in (only set after login).",
    duration: "Up to 30 days",
  },
  {
    name: "authjs.csrf-token",
    type: "Cookie",
    purpose: "Protects the sign-in process against CSRF attacks.",
    duration: "Session",
  },
  {
    name: "authjs.callback-url",
    type: "Cookie",
    purpose: "Remembers which page to return to after login.",
    duration: "Session",
  },
  {
    name: "streetlens:local-likes",
    type: "Local Storage",
    purpose: "Stores your likes on this device if you are not signed in.",
    duration: "Until you delete it",
  },
  {
    name: "streetlens:user-location",
    type: "Local Storage",
    purpose:
      "Stores your last known position (only if you allowed location access) to center the map.",
    duration: "Until you delete it",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageIntro
        title="Privacy Policy"
        subtitle="How we handle your data"
        bgImage="/images/stage_impressum.jpg"
        className="font-fjalla rounded-none h-50 lg:h-80 sm:px-5 md:px-10 lg:px-40 lg:py-15 text-black"
      />

      <section className="mx-auto my-20 max-w-6xl px-4">
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="space-y-8 text-base leading-6">
              <PolicySection title="1. Controller">
                <p>
                  The controller responsible for data processing on this website
                  within the meaning of the General Data Protection Regulation
                  (GDPR) is:
                </p>
                <p>
                  Karsten Weng
                  <br />
                  10999 Berlin
                  <br />
                  Germany
                  <br />
                  <a
                    href="mailto:info@berlin-street-view.de"
                    className="underline underline-offset-2"
                  >
                    info@berlin-street-view.de
                  </a>
                </p>
              </PolicySection>

              <PolicySection title="2. Overview">
                <p>
                  BERLIN STREET VIEW is a non-commercial web app for discovering
                  street art in Berlin. You can browse artworks and the map
                  without creating an account. We do not use analytics or
                  tracking tools, advertising, or social media plugins, and we
                  do not sell your data.
                </p>
              </PolicySection>

              <PolicySection title="3. Hosting and Server Log Files">
                <p>
                  This website is hosted by Vercel Inc., 440 N Barranca Ave
                  #4133, Covina, CA 91723, USA. When you visit the website,
                  Vercel automatically processes technical data that your
                  browser transmits, such as IP address, date and time of the
                  request, requested URL, referrer URL, browser type and
                  operating system. This data is required to deliver the website
                  securely and is stored only temporarily in server logs.
                </p>
                <p>
                  Legal basis: Art. 6(1)(f) GDPR (legitimate interest in the
                  secure and stable operation of the website). More information:{" "}
                  <ExternalLink href="https://vercel.com/legal/privacy-policy">
                    vercel.com/legal/privacy-policy
                  </ExternalLink>
                </p>
              </PolicySection>

              <PolicySection title="4. Sign-in with GitHub or Google">
                <p>
                  You can optionally sign in with your GitHub or Google account.
                  When you do so, you are redirected to the respective provider,
                  and after you agree, we receive your name, email address,
                  profile picture and the account ID of that provider. We store
                  this data in our user database to create your account, display
                  your profile and save your likes. We do not receive your
                  password.
                </p>
                <p>
                  Providers: GitHub Inc., 88 Colin P. Kelly Jr. Street, San
                  Francisco, CA 94107, USA (
                  <ExternalLink href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">
                    privacy statement
                  </ExternalLink>
                  ) and Google Ireland Limited, Gordon House, Barrow Street,
                  Dublin 4, Ireland (
                  <ExternalLink href="https://policies.google.com/privacy">
                    privacy policy
                  </ExternalLink>
                  ).
                </p>
                <p>
                  Legal basis: Art. 6(1)(b) GDPR (providing the user account you
                  requested). You can ask us to delete your account at any time
                  by sending an email to the address above.
                </p>
              </PolicySection>

              <PolicySection title="5. Database">
                <p>
                  Artwork entries, user accounts and likes are stored in a
                  MongoDB Atlas database operated by MongoDB, Inc., 1633
                  Broadway, 38th Floor, New York, NY 10019, USA, as our
                  processor under a data processing agreement pursuant to Art.
                  28 GDPR.
                </p>
              </PolicySection>

              <PolicySection title="6. Cookies and Local Storage">
                <p>
                  We only use cookies and browser storage that are technically
                  necessary for the functions you actively use (§ 25(2) TDDDG).
                  No tracking cookies are set.
                </p>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b">
                        <th className="py-2 pr-4 font-semibold">Name</th>
                        <th className="py-2 pr-4 font-semibold">Type</th>
                        <th className="py-2 pr-4 font-semibold">Purpose</th>
                        <th className="py-2 font-semibold">Duration</th>
                      </tr>
                    </thead>
                    <tbody>
                      {BROWSER_STORAGE.map((entry) => (
                        <tr key={entry.name} className="border-b align-top">
                          <td className="py-2 pr-4 font-mono text-xs break-all">
                            {entry.name}
                          </td>
                          <td className="py-2 pr-4">{entry.type}</td>
                          <td className="py-2 pr-4">{entry.purpose}</td>
                          <td className="py-2">{entry.duration}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p>
                  On secure connections, the cookie names may carry the prefix{" "}
                  <code>__Secure-</code> or <code>__Host-</code>. You can delete
                  cookies and local storage at any time in your browser
                  settings.
                </p>
              </PolicySection>

              <PolicySection title="7. Location Access">
                <p>
                  To show artworks near you, the app can ask for your current
                  location via your browser. Your location is only accessed if
                  you allow it in the browser prompt. It is processed and stored
                  exclusively on your device (see local storage above) and is
                  not sent to our server.
                </p>
                <p>
                  Legal basis: Art. 6(1)(a) GDPR (consent). You can revoke the
                  permission at any time in your browser settings.
                </p>
              </PolicySection>

              <PolicySection title="8. Maps">
                <p>
                  Maps are displayed with the open-source library MapLibre. The
                  map tiles are loaded from CARTO (CARTO Inc., 307 Fifth Avenue,
                  New York, NY 10016, USA) and, in some views, from OpenFreeMap.
                  To load the tiles, your browser connects to their servers,
                  which thereby receive your IP address and technical request
                  data.
                </p>
                <p>
                  Legal basis: Art. 6(1)(f) GDPR (legitimate interest in an
                  interactive map display). More information:{" "}
                  <ExternalLink href="https://carto.com/privacy">
                    carto.com/privacy
                  </ExternalLink>
                  ,{" "}
                  <ExternalLink href="https://openfreemap.org/privacy">
                    openfreemap.org/privacy
                  </ExternalLink>
                </p>
              </PolicySection>

              <PolicySection title="9. Images (Cloudinary)">
                <p>
                  Artwork images are stored and delivered via Cloudinary Ltd.,
                  3400 Central Expressway, Suite 110, Santa Clara, CA 95051,
                  USA. When an image is displayed, your browser loads it from
                  Cloudinary&apos;s servers, which thereby receive your IP
                  address and technical request data.
                </p>
                <p>
                  When administrators upload a photo, its embedded GPS metadata
                  (EXIF) is read to determine the location of the artwork.
                </p>
                <p>
                  Legal basis: Art. 6(1)(f) GDPR (legitimate interest in fast
                  and reliable image delivery). More information:{" "}
                  <ExternalLink href="https://cloudinary.com/privacy">
                    cloudinary.com/privacy
                  </ExternalLink>
                </p>
              </PolicySection>

              <PolicySection title="10. Fonts">
                <p>
                  The fonts used on this website are hosted on our own server.
                  No connection to Google Fonts or other font providers is made
                  when you visit the website.
                </p>
              </PolicySection>

              <PolicySection title="11. External Links">
                <p>
                  This website contains links to external websites (e.g. GitHub,
                  LinkedIn, Instagram, Google Maps). Data is only transmitted to
                  these providers when you click such a link. Their own privacy
                  policies apply from that point on.
                </p>
              </PolicySection>

              <PolicySection title="12. Transfers to Third Countries">
                <p>
                  Some of the providers mentioned above are based in the USA or
                  may process data there. Transfers are based on the EU-U.S.
                  Data Privacy Framework (where the provider is certified) or on
                  the EU Standard Contractual Clauses (Art. 46(2)(c) GDPR).
                </p>
              </PolicySection>

              <PolicySection title="13. Storage Period">
                <p>
                  We store personal data only as long as necessary for the
                  respective purpose. Account data and likes are stored until
                  you ask us to delete your account. Server log data is deleted
                  automatically after a short period.
                </p>
              </PolicySection>

              <PolicySection title="14. Your Rights">
                <p>
                  You have the right to access (Art. 15 GDPR), rectification
                  (Art. 16), erasure (Art. 17), restriction of processing (Art.
                  18), data portability (Art. 20) and to object to processing
                  based on legitimate interests (Art. 21). You can withdraw any
                  consent you have given at any time with effect for the future.
                  To exercise your rights, simply send an email to the address
                  above.
                </p>
                <p>
                  You also have the right to lodge a complaint with a data
                  protection supervisory authority, e.g. the Berlin Commissioner
                  for Data Protection and Freedom of Information (
                  <ExternalLink href="https://www.datenschutz-berlin.de">
                    datenschutz-berlin.de
                  </ExternalLink>
                  ).
                </p>
              </PolicySection>

              <section>
                <h2 className="text-base font-semibold">Last updated</h2>
                <p className="mt-2">December 11, 2026</p>
              </section>
            </div>
          </div>

          <aside className="lg:col-span-1">
            <div className="rounded-2xl border bg-muted/30 p-5 text-sm leading-6">
              <h2 className="text-xl font-semibold">Privacy Contact</h2>
              <p className="mt-3">
                Karsten Weng
                <br />
                10999 Berlin
                <br />
                Germany
              </p>
              <p className="mt-3">
                <a
                  href="mailto:info@berlin-street-view.de"
                  className="underline underline-offset-2"
                >
                  info@berlin-street-view.de
                </a>
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
