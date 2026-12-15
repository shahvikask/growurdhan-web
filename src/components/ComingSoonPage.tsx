import { useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { BrandMark, BrandWordmark } from './BrandMark';
import type { LegalDocument } from '../data/growurdhanData';
import vaultStoneImg from '../assets/images/private_vault_stone_1795578719484.jpg';

interface ComingSoonPageProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenLegal: (id: LegalDocument['id']) => void;
}

const LAUNCH_PILLARS = [
  {
    step: '01',
    title: 'Built for Indian Households',
    detail:
      'Keep mutual funds, shares, gold, bank deposits, PPF, insurance, property, and loans organised for Self, Spouse, Children, and Family HUF.',
  },
  {
    step: '02',
    title: 'Private on Your Phone',
    detail:
      'Your family records stay locked on your Android phone with optional encrypted folder backups — no cloud servers and no ads.',
  },
  {
    step: '03',
    title: 'Official Google Play Release',
    detail:
      'GrowUrDhan will launch exclusively on the official Google Play Store. This website will go live as soon as the app is ready.',
  },
];

export function ComingSoonPage({ theme, onToggleTheme, onOpenLegal }: ComingSoonPageProps) {
  const [heroImgError, setHeroImgError] = useState(false);

  return (
    <div
      id="top"
      className="min-h-screen flex flex-col bg-[#FAF6EE] dark:bg-[#07131F] text-[#1C1917] dark:text-[#F4F7FB] transition-colors duration-200"
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#0C2338] focus:text-[#F6EFE3] focus:font-semibold"
      >
        Skip to content
      </a>

      {/* Minimal Top Bar */}
      <header className="border-b border-[#E3D9C8] dark:border-[#1C374F] bg-white/92 dark:bg-[#0C1C2C]/92 backdrop-blur-md">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
          <a
            href="#top"
            className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F766E] dark:focus-visible:outline-[#F5C14A] rounded-md whitespace-nowrap shrink-0"
            aria-label="GrowUrDhan Home"
          >
            <BrandWordmark />
          </a>

          <div className="flex items-center gap-4 shrink-0">
            <span className="hidden sm:inline text-xs font-medium text-[#6B5E52] dark:text-[#9BB3C7] whitespace-nowrap">
              Under Maintenance · Launching Soon
            </span>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to Light theme' : 'Switch to Dark theme'}
              title={theme === 'dark' ? 'Switch to Light theme' : 'Switch to Dark theme'}
              className="inline-flex items-center justify-center gap-1.5 px-3 h-10 rounded-lg border border-[#E3D9C8] dark:border-[#1C374F] bg-[#FBF8F2] dark:bg-[#102536] text-xs font-semibold text-[#1C1917] dark:text-[#F4F7FB] hover:border-[#B87D0B] dark:hover:border-[#F5C14A] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-4 h-4 text-[#F5C14A]" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-[#0C2338]" />
                  <span>Dark</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Centered Split Editorial Hero */}
      <main
        id="main"
        className="flex-1 flex items-center py-12 sm:py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left: Announcement & Launch Pillars */}
            <div className="lg:col-span-7 flex flex-col justify-center space-y-8">
              <div className="space-y-4">
                <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#B87D0B] dark:text-[#F5C14A]">
                  Temporary Maintenance · Coming Soon
                </p>

                <h1 className="text-[2.25rem] sm:text-[3rem] lg:text-[3.5rem] font-extrabold tracking-[-0.03em] leading-[1.08] text-[#1C1917] dark:text-[#F4F7FB] [text-wrap:balance]">
                  GrowUrDhan is getting ready to launch.
                </h1>

                <p className="text-base sm:text-lg leading-relaxed text-[#6B5E52] dark:text-[#9BB3C7] max-w-[60ch]">
                  Our website is temporarily under maintenance while we complete final checks for
                  the GrowUrDhan Android app. We will go live here as soon as our app is ready for
                  release on the Google Play Store.
                </p>
              </div>

              {/* Clean Hairline-Separated Pillars */}
              <div className="border-t border-[#E3D9C8] dark:border-[#1C374F] divide-y divide-[#E3D9C8] dark:divide-[#1C374F]">
                {LAUNCH_PILLARS.map((item) => (
                  <div
                    key={item.step}
                    className="py-4 sm:py-5 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4 items-baseline"
                  >
                    <div className="sm:col-span-5 flex items-baseline gap-2.5">
                      <span className="font-mono tabular-nums text-xs font-semibold text-[#B87D0B] dark:text-[#F5C14A]">
                        {item.step}.
                      </span>
                      <h2 className="text-sm sm:text-[15px] font-bold text-[#1C1917] dark:text-[#F4F7FB]">
                        {item.title}
                      </h2>
                    </div>
                    <p className="sm:col-span-7 text-sm leading-relaxed text-[#6B5E52] dark:text-[#9BB3C7]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>

              <p className="text-xs sm:text-sm text-[#6B5E52] dark:text-[#9BB3C7]">
                No unofficial downloads or email sign-ups are offered here — please check back once
                GrowUrDhan is live on Google Play.
              </p>
            </div>

            {/* Right: Architectural Brand Card */}
            <div className="lg:col-span-5 flex">
              <div className="w-full rounded-2xl overflow-hidden border border-[#E3D9C8] dark:border-[#1C374F] bg-[#0C1C2C] text-[#F4F7FB] flex flex-col justify-between relative min-h-[380px]">
                {/* Backdrop Photography + Measured Scrim */}
                {!heroImgError ? (
                  <img
                    src={vaultStoneImg}
                    alt="Dark stone and brass architectural detail representing GrowUrDhan's private family vault"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="absolute inset-0 w-full h-full object-cover opacity-45"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-br from-[#0C2338] via-[#091826] to-[#07131F]"
                  />
                )}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#07131F] via-[#07131F]/80 to-[#07131F]/55"
                />

                {/* Top Brand Emblem */}
                <div className="relative z-10 p-6 sm:p-8 flex items-center justify-between gap-4">
                  <span className="text-xs font-medium text-[#9BB3C7]">www.growurdhan.com</span>
                  <span className="text-xs font-semibold text-[#F5C14A]">Android App</span>
                </div>

                {/* Center Focal Emblem */}
                <div className="relative z-10 px-6 sm:px-8 py-6 flex flex-col items-start gap-4">
                  <div className="p-2.5 rounded-2xl bg-[#0C1C2C]/90 border border-[#23435E]">
                    <BrandMark size={64} className="ring-0 rounded-xl" />
                  </div>
                  <div className="space-y-1.5">
                    <div className="text-xl sm:text-2xl font-extrabold tracking-[-0.03em] text-[#F4F7FB]">
                      Grow
                      <span className="text-[#F5C14A] underline decoration-[#F5C14A] decoration-2 underline-offset-[4px]">
                        Ur
                      </span>
                      <span className="text-[#2DD4BF]">Dhan</span>
                    </div>
                    <p className="text-sm leading-relaxed text-[#CBD9E6] max-w-[34ch]">
                      One private place to track your entire family’s wealth.
                    </p>
                  </div>
                </div>

                {/* Bottom Launch Summary Rows */}
                <div className="relative z-10 p-6 sm:p-8 pt-5 border-t border-[#1C374F]/90 bg-[#07131F]/70 backdrop-blur-sm">
                  <dl className="space-y-3 text-xs sm:text-sm">
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-[#9BB3C7]">Release Status</dt>
                      <dd className="font-semibold text-[#F5C14A] text-right">
                        Preparing for Google Play
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-4 pt-3 border-t border-[#1C374F]/70">
                      <dt className="text-[#9BB3C7]">Coverage</dt>
                      <dd className="font-mono tabular-nums font-semibold text-[#F4F7FB] text-right">
                        12 Categories · 81 Products
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-4 pt-3 border-t border-[#1C374F]/70">
                      <dt className="text-[#9BB3C7]">Launch Offer</dt>
                      <dd className="font-semibold text-[#2DD4BF] text-right">
                        90-Day Free Trial · No Card Needed
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Quiet Footer (Keeps Privacy / Terms / Delete Account accessible for Play Store review) */}
      <footer className="border-t border-[#E3D9C8] dark:border-[#1C374F] bg-[#F3EDE1] dark:bg-[#050E17] py-6">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-[#6B5E52] dark:text-[#9BB3C7]">
          <p className="leading-relaxed">
            <strong className="font-semibold text-[#1C1917] dark:text-[#F4F7FB]">
              GrowUrDhan
            </strong>{' '}
            · Private family financial record-keeping app. Not a broker, bank, or investment
            adviser.
          </p>

          <nav aria-label="Legal and policy links" className="flex flex-wrap items-center gap-x-5 gap-y-2 shrink-0">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="font-medium hover:text-[#0F766E] dark:hover:text-[#F5C14A] transition-colors cursor-pointer whitespace-nowrap"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="font-medium hover:text-[#0F766E] dark:hover:text-[#F5C14A] transition-colors cursor-pointer whitespace-nowrap"
            >
              Terms &amp; Conditions
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('delete-account')}
              className="font-medium hover:text-[#0F766E] dark:hover:text-[#F5C14A] transition-colors cursor-pointer whitespace-nowrap"
            >
              Delete Account
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('open-source')}
              className="font-medium hover:text-[#0F766E] dark:hover:text-[#F5C14A] transition-colors cursor-pointer whitespace-nowrap"
            >
              Open-Source Notices
            </button>
          </nav>
        </div>
      </footer>
    </div>
  );
}
