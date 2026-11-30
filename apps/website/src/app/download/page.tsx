import Link from "next/link";
import { ButtonLink, Container, Notice, PageHeader, Prose } from "@/components/ui";
import { supportedApps, testedMacOSShort } from "@/lib/compatibility";
import { site } from "@/lib/site";

export const metadata = { title: "Download" };

export default function Page() {
  const r = site.release;
  const ready = site.releaseAvailable && r.downloadUrl && r.version && r.sha256;
  return (
    <>
      <PageHeader
        title="Download"
        intro={ready ? "Try PlainClick free for 7 days. No account, payment or licence key needed to start." : undefined}
      />
      {!ready ? (
        <Container className="py-10">
          <div className="max-w-2xl space-y-4">
            <Notice>
              <strong>There is no public download yet.</strong> PlainClick is still being built and tested. We won&apos;t
              post a download link until a build has passed testing.
            </Notice>
            <ButtonLink href="/#film">Watch the launch film</ButtonLink>
          </div>
        </Container>
      ) : (
        <>
          <Container className="py-4">
            <div id="get" className="max-w-3xl scroll-mt-24 rounded-[28px] border border-line bg-card p-6 shadow-soft sm:p-8">
              <a href={r.downloadUrl} className="inline-flex min-h-11 items-center rounded-full bg-accent px-6 py-3 text-[17px] font-semibold text-white no-underline transition hover:bg-[var(--accent-hover)]">
                Download PlainClick {r.version}
              </a>
              <p className="mt-3 text-[15px] text-muted">
                Includes a 7-day free trial. No account, payment or licence key needed to start.{" "}
                <a href="#first-launch" className="text-link hover:underline">What to expect on first launch</a>
              </p>
              <h2 className="mt-7 text-[19px] font-semibold">Before you install</h2>
              <dl className="mt-3 grid gap-4 text-[15px] sm:grid-cols-3">
                <div>
                  <dt className="font-semibold">Your Mac</dt>
                  <dd className="mt-1 text-muted">{r.minimumMacOS} or later, Apple silicon or Intel (one universal app). Tested on {testedMacOSShort}.</dd>
                </div>
                <div>
                  <dt className="font-semibold">Supported apps</dt>
                  <dd className="mt-1 text-muted">
                    {supportedApps.join(", ")}, with the tested actions on the{" "}
                    <Link href="/compatibility" className="text-link hover:underline">compatibility page</Link>. Other apps aren&apos;t supported.
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold">Signature</dt>
                  <dd className="mt-1 text-muted">
                    {site.releaseNotarized ? (
                      <>Signed with an Apple Developer ID and notarized by Apple (Apple&apos;s automated malware check, not an endorsement).</>
                    ) : (
                      <>
                        Signed with PlainClick&apos;s own certificate, <strong className="text-ink">not notarized by Apple</strong>. macOS asks you to approve it once with{" "}
                        <a href="#open-anyway" className="text-link hover:underline">Open Anyway</a>.
                      </>
                    )}
                  </dd>
                </div>
              </dl>
              <p className="mt-4 break-all text-[13px] text-muted">SHA-256: <code>{r.sha256}</code></p>
            </div>
          </Container>
          <Prose>
            <h2 id="first-launch">What to expect on first launch</h2>
            <ol>
              <li>Open the downloaded <code>PlainClick.zip</code>, drag <strong>PlainClick</strong> into <strong>Applications</strong>, and open it.</li>
              {!site.releaseNotarized && (
                <li>macOS won&apos;t open it the first time because it isn&apos;t notarized. Allow it once with <a href="#open-anyway">Open Anyway</a> (steps below).</li>
              )}
              <li>PlainClick appears as an icon in the menu bar. It has no Dock icon and no window to begin with.</li>
              <li>Open a supported app, such as TextEdit, and press <strong>⌃⌥P</strong> (Control-Option-P). The PlainClick panel opens beside it.</li>
              <li>Click <strong>Turn on app control…</strong> in the panel. macOS asks you to allow Accessibility: open System Settings and switch <strong>PlainClick</strong> on. PlainClick uses it only to press the menu commands of supported apps.</li>
              <li>Click a button in the panel, such as <strong>Find</strong>. Your 7-day trial starts with that first click. You can see the days left from the menu-bar icon → <strong>Manage Licence…</strong></li>
              <li>The next time you open PlainClick, it asks whether to check for updates automatically. Either answer is fine; you can always choose <strong>Check for Updates…</strong> from its menu.</li>
            </ol>
            <p>
              When the trial ends, the panel stops pressing commands until you buy a licence. The appearance guide in Settings stays free.
              {site.checkoutEnabled && <> <Link href="/pricing">See pricing</Link>.</>}
            </p>

            <h2 id="activate">Already bought? Activate your licence</h2>
            <ol>
              <li>Install PlainClick as above, including Open Anyway and Accessibility.</li>
              <li>Choose <strong>Manage Licence…</strong> from the PlainClick menu-bar icon.</li>
              <li>Paste the licence key from your purchase email and click <strong>Activate</strong>. This needs an internet connection.</li>
              <li>A licence covers up to two Macs you own. To move it, click <strong>Deactivate this Mac</strong> on the old one first.</li>
            </ol>
            <p>
              Can&apos;t find your key? See <Link href="/recover">find my licence</Link>.
            </p>

            <h2>Install</h2>
            <ol>
              <li>Open the downloaded <code>PlainClick.zip</code>. Your Mac unzips it into <strong>PlainClick</strong>.</li>
              <li>Drag PlainClick into your <strong>Applications</strong> folder.</li>
              <li>Open PlainClick from Applications.</li>
            </ol>

            {!site.releaseNotarized && (
              <>
                <h2 id="open-anyway">The first time you open it</h2>
                <p>
                  macOS shows a message like &ldquo;Apple could not verify &lsquo;PlainClick&rsquo; is free of malware&rdquo;
                  and won&apos;t open it. That&apos;s expected for apps that aren&apos;t notarized. Click <strong>Done</strong>, then:
                </p>
                <ol>
                  <li>Open the Apple menu → <strong>System Settings</strong> → <strong>Privacy &amp; Security</strong>.</li>
                  <li>Scroll down to <strong>Security</strong>. You&apos;ll see &ldquo;PlainClick was blocked…&rdquo;.</li>
                  <li>Click <strong>Open Anyway</strong>, confirm with your password or Touch ID, then click <strong>Open Anyway</strong> again.</li>
                </ol>
                <p>
                  You do this once, when you first install it. Later versions install from PlainClick&apos;s menu → <strong>Check for Updates…</strong> without this step (if you download a new version from this page, you&apos;ll need to do it again). It allows <strong>only PlainClick</strong>. Keep Gatekeeper and every other
                  security setting switched on. You never need to turn them off for PlainClick. If you&apos;d rather not
                  do this, don&apos;t install it.
                </p>
                <p>
                  Optional check before opening: in Terminal, run <code>shasum -a 256 ~/Downloads/PlainClick.zip</code> and
                  compare the result with the SHA-256 above.
                </p>
              </>
            )}
            <p>
              Older versions and release notes are on the <a href={site.releasesUrl}>releases page</a>.
            </p>
          </Prose>
        </>
      )}
    </>
  );
}
