import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

export const metadata: Metadata = {
  title: "Privacy Policy | OneLight Interactive",
  description:
    "How OneLight Interactive handles personal data for Cleaning Simulator, our website, newsletter and contact form.",
};

export default function PrivacyPolicy() {
  return (
    <main className="selectable relative min-h-screen bg-slate-950 text-slate-300 selection:bg-cyan-500/30">
      <ScrollToTop />
      {/* Subtle ambient gradient background for a clean reading experience */}
      <div className="fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-slate-950" />
      
      <div className="relative z-20">
        <Navbar />

        <div className="mx-auto w-full max-w-[1920px] px-6 py-32 md:px-12 lg:px-24 xl:px-32">
          {/* HEADER */}
          <header className="mb-20 border-b border-white/5 pb-16 text-center lg:text-left">
            <h1 className="brand-font mb-6 text-5xl font-bold uppercase tracking-widest text-white md:text-7xl lg:text-8xl drop-shadow-lg">
              Privacy Policy
            </h1>
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-400/80 md:text-base font-semibold">
              Last updated: 11/27/2026
            </p>
          </header>

          <div className="flex flex-col gap-16 lg:flex-row lg:gap-24">
            
            {/* SIDEBAR NAVIGATION */}
            <aside className="hidden w-1/4 shrink-0 lg:block">
              <div className="sticky top-40 rounded-3xl border border-white/5 bg-white/[0.02] p-8 backdrop-blur-xl">
                <h2 className="brand-font mb-8 text-xl font-bold uppercase tracking-widest text-white">
                  Contents
                </h2>
                <nav aria-label="Privacy policy sections" className="flex flex-col gap-5 text-sm uppercase tracking-wider text-slate-400">
                  <a href="#intro" className="transition hover:text-cyan-400">1. Introduction</a>
                  <a href="#collection" className="transition hover:text-cyan-400">2. Information Collection</a>
                  <a href="#usage" className="transition hover:text-cyan-400">3. How We Use Info</a>
                  <a href="#handling" className="transition hover:text-cyan-400">4. Data Handling</a>
                  <a href="#additional" className="transition hover:text-cyan-400">5. Additional Info</a>
                  <a href="#rights" className="transition hover:text-cyan-400">6. Rights & Contact</a>
                </nav>
              </div>
            </aside>

            {/* MAIN CONTENT */}
            <div className="w-full max-w-4xl lg:w-3/4">
              
              {/* INTRO BLOCKS */}
              <div className="mb-20 space-y-8 text-lg font-light leading-relaxed text-slate-300 md:text-xl md:leading-loose">
                <p>
                  We understand that your privacy is important to you and that you care about how your personal data is used and shared. OneLight Interactive (“we”, “us”, “our”) respects and values the privacy of everyone who uses our game <strong className="font-medium text-white">Cleaning Simulator</strong> (the “Game”) and our related website and services.
                </p>
                <p>
                  This Privacy Policy explains how we handle personal data, what information may be collected, how and why it is used, and your rights in relation to that information.
                </p>
                <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/5 p-8 font-medium text-cyan-50">
                  <p>By downloading, accessing, or using the Game or our website, you agree to this Privacy Policy.</p>
                </div>
              </div>

              {/* 1. INTRODUCTION */}
              <section id="intro" className="mb-24 scroll-mt-40">
                <h2 className="brand-font mb-10 border-b border-white/10 pb-6 text-3xl font-bold uppercase tracking-wide text-cyan-400 md:text-5xl">
                  1. Introduction & Company Info
                </h2>
                <div className="space-y-8 text-base font-light leading-relaxed text-slate-300 md:text-lg">
                  <p>
                    OneLight Interactive acts as the <strong className="font-medium text-white">Data Controller</strong> responsible for the processing of your personal data — meaning we determine how and why your personal data is processed under applicable data protection legislation.
                  </p>
                  <p>
                    When we refer to “personal data”, we mean any information relating to an identifiable individual.
                  </p>
                  
                  <div className="my-10 rounded-2xl bg-white/[0.03] p-8 border border-white/5 md:p-10">
                    <h3 className="mb-6 text-sm font-semibold uppercase tracking-widest text-cyan-500">Company Details</h3>
                    <p className="text-xl font-medium text-white">OneLight Interactive</p>
                    <p className="mt-4 text-slate-400">
                      AP B11 1ER ETAGE IMMEUBLE SALMA AV HABIB BOURGUIBA<br />
                      Cité El Ghazala 1, Raoued, Ariana, 2083<br />
                      Tunis, Tunisia
                    </p>
                    <p className="mt-6">
                      Email: <a href="mailto:admin@onelightinteractive.com" className="text-cyan-400 transition hover:text-cyan-300">admin@onelightinteractive.com</a>
                    </p>
                  </div>
                  
                  <p>
                    This Policy describes what information we collect or receive, how we use it, and your rights in relation to that information.
                  </p>
                </div>
              </section>

              {/* 2. COLLECTION */}
              <section id="collection" className="mb-24 scroll-mt-40">
                <h2 className="brand-font mb-10 border-b border-white/10 pb-6 text-3xl font-bold uppercase tracking-wide text-cyan-400 md:text-5xl">
                  2. Information We Collect or Receive
                </h2>
                
                <div className="mb-16">
                  <h3 className="mb-8 text-2xl font-semibold text-white md:text-3xl">2.1 Information You Provide</h3>
                  <div className="space-y-6 text-base font-light leading-relaxed text-slate-300 md:text-lg">
                    <p>We collect limited personal data when you voluntarily provide it, including:</p>
                    <ul className="ml-4 space-y-4">
                      <li className="relative pl-8 before:absolute before:left-0 before:top-2.5 before:h-1.5 before:w-4 before:rounded-sm before:bg-cyan-500/60">contact information, such as your email address, when you contact us for support or feedback or subscribe to updates or newsletters;</li>
                      <li className="relative pl-8 before:absolute before:left-0 before:top-2.5 before:h-1.5 before:w-4 before:rounded-sm before:bg-cyan-500/60">your name, message content, and any other information you voluntarily provide through communications with us.</li>
                    </ul>
                  </div>
                </div>

                <div className="mb-16">
                  <h3 className="mb-8 text-2xl font-semibold text-white md:text-3xl">2.2 Information Collected Automatically</h3>
                  <div className="space-y-6 text-base font-light leading-relaxed text-slate-300 md:text-lg">
                    <p>We automatically collect certain data when you interact with the Game or our Services, including:</p>
                    <ul className="ml-4 space-y-4">
                      <li className="relative pl-8 before:absolute before:left-0 before:top-2.5 before:h-2 before:w-2 before:rounded-full before:bg-cyan-500">your IP address;</li>
                      <li className="relative pl-8 before:absolute before:left-0 before:top-2.5 before:h-2 before:w-2 before:rounded-full before:bg-cyan-500">device identifiers and hardware information (such as your VR headset model);</li>
                      <li className="relative pl-8 before:absolute before:left-0 before:top-2.5 before:h-2 before:w-2 before:rounded-full before:bg-cyan-500">operating system and platform type (e.g., Meta Quest, SteamVR);</li>
                      <li className="relative pl-8 before:absolute before:left-0 before:top-2.5 before:h-2 before:w-2 before:rounded-full before:bg-cyan-500">a platform account or player identifier and, where provided, your age category;</li>
                      <li className="relative pl-8 before:absolute before:left-0 before:top-2.5 before:h-2 before:w-2 before:rounded-full before:bg-cyan-500">usage data, gameplay activity, session duration, and crash or diagnostic logs.</li>
                    </ul>
                    <p>This information helps us understand how users interact with the Game and allows us to improve performance, stability, and the overall experience. We are responsible for the data we collect through these platform features and use it only as described in this Policy.</p>
                  </div>
                </div>

                <div>
                  <h3 className="mb-8 text-2xl font-semibold text-white md:text-3xl">2.3 Information from Third-Party Platforms</h3>
                  <div className="space-y-6 text-base font-light leading-relaxed text-slate-300 md:text-lg">
                    <p>The Game may be distributed through third-party platforms such as Meta, Steam, or other digital storefronts.</p>
                    <p>These platforms may provide us with limited information, such as:</p>
                    <ul className="ml-4 space-y-4">
                      <li className="relative pl-8 before:absolute before:left-0 before:top-2.5 before:h-2 before:w-2 before:rotate-45 before:bg-cyan-400">purchase confirmation or transaction status;</li>
                      <li className="relative pl-8 before:absolute before:left-0 before:top-2.5 before:h-2 before:w-2 before:rotate-45 before:bg-cyan-400">entitlement status (e.g., ownership of the Game);</li>
                      <li className="relative pl-8 before:absolute before:left-0 before:top-2.5 before:h-2 before:w-2 before:rotate-45 before:bg-cyan-400">anonymized or aggregated identifiers.</li>
                    </ul>
                    <div className="mt-8 rounded-2xl bg-white/[0.02] border border-white/5 p-6 italic text-slate-400">
                      <p>These platforms process data independently under their own privacy policies, and we do not control how they do so. Where data is provided to us or collected through platform features on our behalf, we take responsibility for it as described in this Policy.</p>
                    </div>
                  </div>
                </div>
              </section>

              {/* 3. HOW WE USE INFO */}
              <section id="usage" className="mb-24 scroll-mt-40">
                <h2 className="brand-font mb-10 border-b border-white/10 pb-6 text-3xl font-bold uppercase tracking-wide text-cyan-400 md:text-5xl">
                  3. How We Use Information
                </h2>
                <div className="space-y-16 text-base font-light leading-relaxed text-slate-300 md:text-lg">
                  <p>We use personal data only where necessary and for limited purposes.</p>

                  <div>
                    <h3 className="mb-6 text-2xl font-semibold text-white">3.1 Use of Provided Information</h3>
                    <p className="mb-6">Where you provide personal data directly, we may use it to:</p>
                    <ul className="ml-4 space-y-4">
                      <li className="relative pl-8 before:absolute before:left-0 before:top-2.5 before:h-2 before:w-2 before:rounded-sm before:bg-cyan-500">respond to enquiries or support requests;</li>
                      <li className="relative pl-8 before:absolute before:left-0 before:top-2.5 before:h-2 before:w-2 before:rounded-sm before:bg-cyan-500">communicate with you;</li>
                      <li className="relative pl-8 before:absolute before:left-0 before:top-2.5 before:h-2 before:w-2 before:rounded-sm before:bg-cyan-500">send updates where you have subscribed to receive them.</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="mb-6 text-2xl font-semibold text-white">3.2 Automatically Collected Information</h3>
                    <p className="mb-6">The information we collect automatically (such as your IP address, device and hardware information, platform type, account or player identifier, age category, usage and gameplay activity, and crash or diagnostic logs) is used to:</p>
                    <ul className="ml-4 space-y-4">
                      <li className="relative pl-8 before:absolute before:left-0 before:top-2.5 before:h-2 before:w-2 before:rounded-sm before:bg-cyan-500">verify that you own or are entitled to access the Game and confirm age-appropriate access;</li>
                      <li className="relative pl-8 before:absolute before:left-0 before:top-2.5 before:h-2 before:w-2 before:rounded-sm before:bg-cyan-500">understand how players interact with the Game;</li>
                      <li className="relative pl-8 before:absolute before:left-0 before:top-2.5 before:h-2 before:w-2 before:rounded-sm before:bg-cyan-500">improve performance, stability, and the overall experience; and</li>
                      <li className="relative pl-8 before:absolute before:left-0 before:top-2.5 before:h-2 before:w-2 before:rounded-sm before:bg-cyan-500">diagnose technical problems, resolve crashes, and maintain the security and proper functioning of the Game and our Services.</li>
                    </ul>
                  </div>

                  <div className="flex flex-col md:flex-row md:items-center gap-6 rounded-2xl border border-cyan-500/20 bg-cyan-950/30 p-8">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-cyan-500/20 text-cyan-400">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    <p className="text-xl font-medium text-cyan-50">
                      We do not use personal data for advertising, profiling, or behavioural tracking.
                    </p>
                  </div>
                </div>
              </section>

              {/* 4. HANDLING */}
              <section id="handling" className="mb-24 scroll-mt-40">
                <h2 className="brand-font mb-10 border-b border-white/10 pb-6 text-3xl font-bold uppercase tracking-wide text-cyan-400 md:text-5xl">
                  4. Legal Basis, Sharing & Data Handling
                </h2>

                <div className="grid gap-16 md:grid-cols-2">
                  <div>
                    <h3 className="mb-6 text-2xl font-semibold text-white">4.1 Legal Basis</h3>
                    <p className="mb-6 text-slate-300">We process personal data based on:</p>
                    <ul className="ml-4 space-y-4 text-slate-400">
                      <li className="relative pl-8 before:absolute before:left-0 before:top-2.5 before:h-1.5 before:w-1.5 before:rounded-full before:bg-white/30">your consent, where you provide information voluntarily;</li>
                      <li className="relative pl-8 before:absolute before:left-0 before:top-2.5 before:h-1.5 before:w-1.5 before:rounded-full before:bg-white/30">our legitimate interests in responding to communications and operating our services;</li>
                      <li className="relative pl-8 before:absolute before:left-0 before:top-2.5 before:h-1.5 before:w-1.5 before:rounded-full before:bg-white/30">compliance with legal obligations where applicable.</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="mb-6 text-2xl font-semibold text-white">4.2 Data Sharing</h3>
                    <p className="mb-6 font-medium text-cyan-300">We do not sell, rent, or trade personal data.</p>
                    <p className="mb-6 text-slate-300">The limited personal data we may hold may be shared only:</p>
                    <ul className="ml-4 space-y-4 text-slate-400">
                      <li className="relative pl-8 before:absolute before:left-0 before:top-2.5 before:h-1.5 before:w-1.5 before:rounded-full before:bg-white/30">with service providers (such as Firebase) for secure storage and processing;</li>
                      <li className="relative pl-8 before:absolute before:left-0 before:top-2.5 before:h-1.5 before:w-1.5 before:rounded-full before:bg-white/30">when you play co-op, with Unity Multiplayer Services and the other player in your session, as described in <a href="#coop" className="text-cyan-400 transition hover:text-cyan-300">section 5.2</a>;</li>
                      <li className="relative pl-8 before:absolute before:left-0 before:top-2.5 before:h-1.5 before:w-1.5 before:rounded-full before:bg-white/30">where required by law or legal process;</li>
                      <li className="relative pl-8 before:absolute before:left-0 before:top-2.5 before:h-1.5 before:w-1.5 before:rounded-full before:bg-white/30">where necessary to protect our rights or users.</li>
                    </ul>
                  </div>
                </div>

                <div className="mt-16 space-y-16">
                  <div>
                    <h3 className="mb-6 text-2xl font-semibold text-white">4.3 Data Storage and Security</h3>
                    <div className="space-y-4 text-base font-light leading-relaxed text-slate-300 md:text-lg">
                      <p>Personal data is stored using secure third-party infrastructure, including Firebase (Google Cloud).</p>
                      <p>We implement appropriate technical and organisational safeguards to protect personal data against unauthorised access, loss, misuse, alteration, or disclosure. However, no method of electronic transmission or storage is completely secure, and we cannot guarantee absolute security.</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="mb-6 text-2xl font-semibold text-white">4.4 Data Retention</h3>
                    <p className="mb-6 text-base font-light leading-relaxed text-slate-300 md:text-lg">We retain personal data only for as long as necessary:</p>
                    <ul className="ml-4 space-y-4 text-base font-light leading-relaxed text-slate-300 md:text-lg">
                      <li className="relative pl-8 before:absolute before:left-0 before:top-2.5 before:h-1.5 before:w-4 before:rounded-sm before:bg-slate-700"><strong className="text-white font-semibold">email subscription data</strong> is retained until you unsubscribe or request deletion;</li>
                      <li className="relative pl-8 before:absolute before:left-0 before:top-2.5 before:h-1.5 before:w-4 before:rounded-sm before:bg-slate-700"><strong className="text-white font-semibold">contact form data</strong> is retained only as long as necessary to respond and maintain appropriate records;</li>
                      <li className="relative pl-8 before:absolute before:left-0 before:top-2.5 before:h-1.5 before:w-4 before:rounded-sm before:bg-slate-700"><strong className="text-white font-semibold">automatically collected information</strong> (such as device, usage, and diagnostic data) is retained only as long as necessary to operate, secure, and improve the Game, or until you request its deletion.</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="mb-6 text-2xl font-semibold text-white">4.5 International Transfers</h3>
                    <p className="text-base font-light leading-relaxed text-slate-300 md:text-lg">Personal data may be processed in countries outside your own through our service providers. We take reasonable steps to ensure appropriate safeguards are in place.</p>
                  </div>
                </div>
              </section>

              {/* 5. ADDITIONAL */}
              <section id="additional" className="mb-24 scroll-mt-40">
                <h2 className="brand-font mb-10 border-b border-white/10 pb-6 text-3xl font-bold uppercase tracking-wide text-cyan-400 md:text-5xl">
                  5. Additional Information
                </h2>
                
                <div className="space-y-16 text-base font-light leading-relaxed text-slate-300 md:text-lg">
                  <div>
                    <h3 className="mb-6 text-2xl font-semibold text-white">5.1 Third-Party Platforms</h3>
                    <p className="mb-4">Third-party platforms such as Meta, Steam, or other digital storefronts may collect and process personal data independently when you access or purchase the Game.</p>
                    <p className="font-medium text-slate-400">Where these platforms collect data through features used by the Game on our behalf, we take responsibility for that data as described in this Policy. Each platform also acts as a separate, independent controller for the data it processes for its own purposes, under its own privacy policy.</p>
                  </div>

                  <div id="coop" className="scroll-mt-40">
                    <h3 className="mb-6 text-2xl font-semibold text-white">5.2 Co-op Multiplayer</h3>
                    <p className="mb-6">When you play co-op, the Game connects you with the other player through <strong className="font-medium text-white">Unity Multiplayer Services</strong> (Unity Technologies), which runs the session.</p>
                    <ul className="ml-4 space-y-4">
                      <li className="relative pl-8 before:absolute before:left-0 before:top-2.5 before:h-2 before:w-2 before:rounded-full before:bg-cyan-500">Unity creates an anonymous player ID for your device so it can sign in to the service.</li>
                      <li className="relative pl-8 before:absolute before:left-0 before:top-2.5 before:h-2 before:w-2 before:rounded-full before:bg-cyan-500">Your Meta display name and your Meta user ID for this app are sent to the other player in your session, so they can see who they are playing with and so their block list works. Your head and hand positions and your in-game actions are also shared with them while you play.</li>
                      <li className="relative pl-8 before:absolute before:left-0 before:top-2.5 before:h-2 before:w-2 before:rounded-full before:bg-cyan-500">Unity&apos;s servers pass this data between the two players and, like any internet service, process your IP address to do so. See <a href="https://unity.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-cyan-400 transition hover:text-cyan-300">Unity&apos;s privacy policy</a>.</li>
                      <li className="relative pl-8 before:absolute before:left-0 before:top-2.5 before:h-2 before:w-2 before:rounded-full before:bg-cyan-500">To let friends join, the Game tells Meta that you are in a joinable co-op session, together with the session&apos;s join code. Invites go through Meta&apos;s own invite screen; the Game does not read your friends list.</li>
                      <li className="relative pl-8 before:absolute before:left-0 before:top-2.5 before:h-2 before:w-2 before:rounded-full before:bg-cyan-500">The Game checks your Meta block list on your headset only, to keep you out of sessions with people you have blocked. It is not stored or sent anywhere.</li>
                    </ul>
                    <p className="mt-8 rounded-xl border border-white/5 bg-white/[0.02] p-6 text-sm text-slate-400 md:text-base">We do not store any of this data on our own servers, and it is only used while a session is running. There is no voice or text chat. Co-op is not available to accounts under 13.</p>
                  </div>

                  <div>
                    <h3 className="mb-6 text-2xl font-semibold text-white">5.3 Cookies and Website Technologies</h3>
                    <p className="mb-4">Our website may use cookies or similar technologies to ensure proper functionality and improve user experience.</p>
                    <p>You can manage or disable cookies through your browser settings.</p>
                  </div>

                  <div>
                    <h3 className="mb-6 text-2xl font-semibold text-white">5.4 Children</h3>
                    <p className="mb-4 font-medium text-white">Cleaning Simulator is suitable for a general audience.</p>
                    <p className="mb-6">Where personal data is collected (such as through email subscriptions or contact forms), children under 13 should only provide such information with the consent of a parent or guardian. Co-op multiplayer is not available to accounts under 13.</p>
                    <p className="rounded-xl border border-white/5 bg-white/[0.02] p-6 text-sm text-slate-400 md:text-base">If we become aware that personal data has been provided without appropriate consent, we will delete it.</p>
                  </div>
                </div>
              </section>

              {/* 6. RIGHTS & CONTACT */}
              <section id="rights" className="mb-24 scroll-mt-40">
                <h2 className="brand-font mb-10 border-b border-white/10 pb-6 text-3xl font-bold uppercase tracking-wide text-cyan-400 md:text-5xl">
                  6. Your Rights and Contact
                </h2>

                <div className="space-y-16 text-base font-light leading-relaxed text-slate-300 md:text-lg">
                  <div>
                    <h3 className="mb-6 text-2xl font-semibold text-white">6.1 Your Rights</h3>
                    <p className="mb-6">Depending on your jurisdiction, you may have the right to:</p>
                    <div className="flex flex-wrap gap-4">
                      <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-5 py-2.5 text-sm font-medium text-cyan-100">Access your data</span>
                      <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-5 py-2.5 text-sm font-medium text-cyan-100">Request correction</span>
                      <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-5 py-2.5 text-sm font-medium text-cyan-100">Request deletion</span>
                      <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-5 py-2.5 text-sm font-medium text-cyan-100">Withdraw consent</span>
                      <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-5 py-2.5 text-sm font-medium text-cyan-100">Restrict processing</span>
                    </div>
                    <p className="mt-8">To exercise these rights, please contact us.</p>
                  </div>

                  <div>
                    <h3 className="mb-6 text-2xl font-semibold text-white">6.2 How to Request Data Deletion</h3>
                    <p className="mb-6">You can request deletion of any data we hold about you — including information we collect automatically (such as your account identifier and device data), newsletter subscriptions, and contact form submissions — at any time.</p>
                    <ul className="ml-4 space-y-4">
                      <li className="relative pl-8 before:absolute before:left-0 before:top-2.5 before:h-2 before:w-2 before:rounded-full before:bg-cyan-500">Email us at <a href="mailto:admin@onelightinteractive.com" className="text-cyan-400 transition hover:text-cyan-300">admin@onelightinteractive.com</a> with the subject <strong className="font-medium text-white">&ldquo;Data Deletion Request&rdquo;</strong>. We will action your request within 30 days.</li>
                      <li className="relative pl-8 before:absolute before:left-0 before:top-2.5 before:h-2 before:w-2 before:rounded-full before:bg-cyan-500">You can also review and manage data held by the platform you use (such as Meta or Steam) through that platform&apos;s account settings.</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="mb-6 text-2xl font-semibold text-white">6.3 Changes to this Policy</h3>
                    <p>We may update this Privacy Policy from time to time. Updates will be posted with a revised “Last updated” date.</p>
                  </div>

                  <div className="rounded-[32px] border border-white/10 bg-slate-900/50 p-8 shadow-2xl md:p-14">
                    <h3 className="brand-font mb-6 text-3xl font-bold text-white md:text-4xl">6.4 Contact Us</h3>
                    <p className="mb-8">If you have any questions or requests regarding this Privacy Policy, you can contact us at:</p>
                    <a href="mailto:admin@onelightinteractive.com" className="group flex flex-wrap items-center gap-4 text-xl font-medium text-cyan-400 transition hover:text-cyan-300 md:text-2xl">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-8 w-8 md:h-10 md:w-10">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                      </svg>
                      admin@onelightinteractive.com
                    </a>
                  </div>
                </div>
              </section>

            </div>
          </div>
        </div>

        <Footer />
      </div>
    </main>
  );
}