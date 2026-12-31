import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Zap,
  Target,
  Check,
  X,
  Moon,
  Percent,
  ShieldCheck,
  Database,
  TrendingUp,
  ChevronDown,
  FileText,
  CalendarClock,
  Activity,
  Building2,
  Landmark,
  Github,
  Menu,
  Link2,
  Linkedin,
} from 'lucide-react';
import { Tap3pLogo } from './Tap3pLogo';

interface LandingPageProps {
  onLaunchApp: (initialTab?: 'borrower' | 'apr' | 'intents' | 'pools') => void;
  onOpenWhitepaper: () => void;
}

const FAQS = [
  {
    q: 'How does tap3p protect my loan without selling my crypto?',
    a: 'When you turn on protection, underwriters temporarily pay down part of your loan with stablecoins. That immediately lowers your liquidation price so you can ride out price drops. When protection ends, tap3p draws stablecoins back from your loan to repay the underwriters—leaving your crypto untouched.',
  },
  {
    q: 'What happens if the market is still down when my protection expires?',
    a: 'You have until expiry to rebalance your loan (add collateral, repay early, or renew). If at expiry your loan still cannot safely re-borrow the full amount, tap3p automatically sells just enough collateral to pay back the underwriters and leaves the rest with you.',
  },
  {
    q: 'Why is the extra cost so small compared to other hedges?',
    a: 'Because underwriters actually pay down part of your underlying loan during the protection window, you stop paying normal borrow interest on that slice. Those interest savings offset a large share of your protection fee.',
  },
  {
    q: 'What is the difference between Instant Pools and Fill-or-Kill?',
    a: 'Instant Pools fund your protection right away in one step using pre-configured pool rules and daily pricing. Fill-or-Kill lets you post your own fee offer—underwriters fund it together before your deadline, or everyone gets refunded automatically.',
  },
  {
    q: 'Can I add protection to the same loan more than once?',
    a: 'Yes. Once your loan is opened through the tap3p wallet, you can turn protection on anytime you need it. Only one protection can be active on a loan at a time, and as soon as it ends, you can enable protection again.',
  },
  {
    q: 'Which lending protocols does tap3p work with?',
    a: 'tap3p is designed to work with any onchain lending protocol via adapters—starting with Maker / Sky, and extending to Morpho, Euler, Aave, and more.',
  },
];

export const LandingPage: React.FC<LandingPageProps> = ({
  onLaunchApp,
  onOpenWhitepaper,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (!hash) return;
    const target = document.getElementById(hash);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleCopySectionLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    e.preventDefault();
    const url = `${window.location.origin}/#${sectionId}`;
    window.history.replaceState(null, '', `/#${sectionId}`);
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    setCopiedSection(sectionId);
    window.setTimeout(() => {
      setCopiedSection((current) => (current === sectionId ? null : current));
    }, 2000);
  };

  const renderSectionLink = (sectionId: string, label: string) => {
    const isCopied = copiedSection === sectionId;
    return (
      <a
        href={`#${sectionId}`}
        onClick={(e) => handleCopySectionLink(e, sectionId)}
        aria-label={`Copy link to ${label} section`}
        title={`Copy link to ${label}`}
        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-mono transition border ${
          isCopied
            ? 'text-emerald-400 border-emerald-500/40 bg-emerald-500/10'
            : 'text-zinc-500 hover:text-zinc-200 border-zinc-800/80 hover:border-zinc-700 bg-zinc-900/60'
        }`}
      >
        {isCopied ? (
          <>
            <Check className="w-3 h-3" />
            <span>Copied</span>
          </>
        ) : (
          <Link2 className="w-3 h-3" />
        )}
      </a>
    );
  };

  const NAV_LINKS = [
    { href: '#how-it-works', label: 'How it works' },
    { href: '#borrowers', label: 'Borrowers' },
    { href: '#underwriters', label: 'Underwriters' },
    { href: '#institutions', label: 'Institutions' },
    { href: '#faq', label: 'FAQ' },
    { href: '#team', label: 'Team' },
  ];

  return (
    <div className="min-h-screen bg-[#0a0b0e] text-zinc-100 flex flex-col">
      {/* Navbar */}
      <header className="border-b border-zinc-800/70 bg-[#0a0b0e]/90 backdrop-blur sticky top-0 z-30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              setMobileMenuOpen(false);
              if (window.location.hash) {
                window.history.replaceState(null, '', '/');
              }
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="hover:opacity-90 transition"
            title="tap3p Home"
          >
            <Tap3pLogo size={32} />
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm text-zinc-400">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-white transition"
              >
                {item.label}
              </a>
            ))}
            <button
              onClick={onOpenWhitepaper}
              className="hover:text-white transition cursor-pointer"
            >
              Whitepaper
            </button>
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onLaunchApp('borrower')}
              className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-xl text-sm font-medium bg-indigo-600 hover:bg-indigo-500 text-white transition cursor-pointer"
            >
              Launch App
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center p-2 rounded-xl text-zinc-300 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 transition cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="md:hidden border-t border-zinc-800/70 bg-[#0a0b0e] px-4 py-3 flex flex-col gap-1 text-sm text-zinc-300">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-lg hover:bg-zinc-900 hover:text-white transition"
              >
                {item.label}
              </a>
            ))}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenWhitepaper();
              }}
              className="px-3 py-2.5 rounded-lg text-left hover:bg-zinc-900 hover:text-white transition cursor-pointer"
            >
              Whitepaper
            </button>
          </nav>
        )}
      </header>

      {/* Hero Section & Positioning Statement */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-20 pb-20 sm:pt-28 sm:pb-24 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-400 mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          tap3p · Liquidation Protection
        </div>

        <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight text-white max-w-3xl mx-auto leading-[1.08]">
          Protect your crypto loan from liquidation.
          <span className="block text-zinc-400 mt-1">
            Without selling your assets.
          </span>
        </h1>

        <p className="mt-6 text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed">
          Tap into third-party capital whenever markets dip. Independent
          underwriters temporarily pay down your loan so your liquidation price
          drops—keeping your crypto safe until the storm passes.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => onLaunchApp('borrower')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 text-white transition cursor-pointer"
          >
            Try Interactive Simulator
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={onOpenWhitepaper}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-800 transition cursor-pointer"
          >
            <FileText className="w-4 h-4 text-zinc-400" />
            Read Whitepaper
          </button>
          <a
            href="https://github.com/tap3p/tap3p"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
            className="inline-flex items-center justify-center p-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-800 transition"
          >
            <Github className="w-5 h-5" />
          </a>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-zinc-400">
          <span className="inline-flex items-center gap-1.5">
            <Check className="w-3.5 h-3.5 text-emerald-400" />
            Lower liquidation price instantly
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Check className="w-3.5 h-3.5 text-emerald-400" />
            Keep 100% of your collateral upside
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Check className="w-3.5 h-3.5 text-emerald-400" />
            Loan interest offset while protected
          </span>
        </div>

        {/* Supported Protocols Strip */}
        <div className="mt-16 pt-8 border-t border-zinc-800/60">
          <div className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-4">
            Built for any onchain lending protocol
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-sm font-medium text-zinc-400">
            <span>Maker / Sky DSS</span>
            <span>Morpho Blue</span>
            <span>Euler v2</span>
            <span>Aave v3</span>
          </div>
        </div>
      </section>

      {/* Visual Contrast: Without vs With tap3p */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-24 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-[#12141a] border border-zinc-800/80 rounded-2xl p-7">
            <div className="text-xs font-mono uppercase tracking-wider text-rose-400 mb-3">
              Standard Onchain Loan · -30% Drawdown
            </div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Forced liquidation at the bottom
            </h3>
            <ul className="space-y-3 text-sm text-zinc-400">
              <li className="flex items-start gap-2.5">
                <X className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <span>
                  Collateral liquidated automatically with 5%–15% penalty
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <X className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <span>
                  Automated deleveraging tools still sell your collateral on the
                  way down
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <X className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <span>Permanent loss of upside if price recovers next week</span>
              </li>
            </ul>
          </div>

          <div className="bg-[#12141a] border border-indigo-500/35 rounded-2xl p-7">
            <div className="text-xs font-mono uppercase tracking-wider text-emerald-400 mb-3">
              With tap3p Buffer · -30% Drawdown
            </div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Temporary debt relief, collateral intact
            </h3>
            <ul className="space-y-3 text-sm text-zinc-300">
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  Underwriters temporarily pay down your loan to lower your
                  liquidation price
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  Loan interest is offset on the covered amount while protected
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  When protection ends, your loan returns to normal—zero
                  collateral sold
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section
        id="how-it-works"
        className="scroll-mt-20 border-t border-zinc-800/70 bg-[#0d0f14] py-24"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="max-w-xl mb-14">
            <div className="flex items-center gap-2 mb-2">
              <div className="text-xs font-mono uppercase tracking-wider text-indigo-400">
                How it works
              </div>
              {renderSectionLink('how-it-works', 'How it works')}
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              Three simple steps to keep your loan safe.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#12141a] border border-zinc-800/80 rounded-2xl p-6">
              <div className="w-8 h-8 rounded-lg bg-zinc-800 text-zinc-200 font-mono text-sm flex items-center justify-center mb-4">
                1
              </div>
              <h3 className="text-base font-semibold text-white mb-2">
                Connect your loan
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Open your loan through the tap3p wallet and add protection at
                any time during the life of your loan.
              </p>
            </div>

            <div className="bg-[#12141a] border border-zinc-800/80 rounded-2xl p-6">
              <div className="w-8 h-8 rounded-lg bg-zinc-800 text-zinc-200 font-mono text-sm flex items-center justify-center mb-4">
                2
              </div>
              <h3 className="text-base font-semibold text-white mb-2">
                Fund protection
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Fund your protection through a fill-or-kill strategy or
                immediately from an instant underwriter pool.
              </p>
            </div>

            <div className="bg-[#12141a] border border-zinc-800/80 rounded-2xl p-6">
              <div className="w-8 h-8 rounded-lg bg-zinc-800 text-zinc-200 font-mono text-sm flex items-center justify-center mb-4">
                3
              </div>
              <h3 className="text-base font-semibold text-white mb-2">
                Settle
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                You have until expiry to rebalance your loan position. When time
                is up, your loan automatically settles and repays underwriters.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits for Borrowers */}
      <section
        id="borrowers"
        className="scroll-mt-20 py-24 max-w-5xl mx-auto px-4 sm:px-6 w-full"
      >
        <div className="max-w-xl mb-14">
          <div className="flex items-center gap-2 mb-2">
            <div className="text-xs font-mono uppercase tracking-wider text-indigo-400">
              For borrowers
            </div>
            {renderSectionLink('borrowers', 'For borrowers')}
          </div>
          <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
            Built to keep your crypto—and your peace of mind.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#12141a] border border-zinc-800/80 rounded-2xl p-6">
            <div className="w-9 h-9 rounded-xl bg-indigo-500/12 border border-indigo-500/25 flex items-center justify-center mb-4">
              <ShieldCheck className="w-4 h-4 text-indigo-400" />
            </div>
            <h3 className="text-base font-semibold text-white mb-2">
              Collateral protection
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Avoid forced liquidations and steep penalties during sharp dips so
              you keep your full upside when the market recovers.
            </p>
          </div>

          <div className="bg-[#12141a] border border-zinc-800/80 rounded-2xl p-6">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/12 border border-emerald-500/25 flex items-center justify-center mb-4">
              <Percent className="w-4 h-4 text-emerald-400" />
            </div>
            <h3 className="text-base font-semibold text-white mb-2">
              Marginal extra cost
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Your normal loan interest is offset because underwriters repay
              part of your loan while protection is active—leaving only a small
              net fee.
            </p>
          </div>

          <div className="bg-[#12141a] border border-zinc-800/80 rounded-2xl p-6">
            <div className="w-9 h-9 rounded-xl bg-indigo-500/12 border border-indigo-500/25 flex items-center justify-center mb-4">
              <Moon className="w-4 h-4 text-indigo-400" />
            </div>
            <h3 className="text-base font-semibold text-white mb-2">
              Sleep peacefully during weekends
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Step away from price charts during thin weekend markets and
              overnight swings knowing your loan has a safety buffer in place.
            </p>
          </div>
        </div>
      </section>

      {/* For Underwriters */}
      <section
        id="underwriters"
        className="scroll-mt-20 border-t border-zinc-800/70 bg-[#0d0f14] py-24"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="max-w-xl mb-14">
            <div className="flex items-center gap-2 mb-2">
              <div className="text-xs font-mono uppercase tracking-wider text-emerald-400">
                For underwriters
              </div>
              {renderSectionLink('underwriters', 'For underwriters')}
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              Put idle stablecoins to work protecting loans.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#12141a] border border-zinc-800/80 rounded-2xl p-7 flex flex-col justify-between">
              <div>
                <div className="w-9 h-9 rounded-xl bg-emerald-500/12 border border-emerald-500/25 flex items-center justify-center mb-4">
                  <Database className="w-4 h-4 text-emerald-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  Run underwriter pools
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                  Launch and manage your own stablecoin pool with custom risk
                  limits, supported protocols, and daily exponential fee pricing
                  to fund instant protection automatically.
                </p>
              </div>
              <button
                onClick={() => onLaunchApp('pools')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-400 hover:text-indigo-300 transition cursor-pointer w-fit"
              >
                <Zap className="w-3.5 h-3.5" />
                Configure underwriter pools
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="bg-[#12141a] border border-zinc-800/80 rounded-2xl p-7 flex flex-col justify-between">
              <div>
                <div className="w-9 h-9 rounded-xl bg-indigo-500/12 border border-indigo-500/25 flex items-center justify-center mb-4">
                  <TrendingUp className="w-4 h-4 text-indigo-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  Earn yield for protecting loans
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                  Fund borrower protection requests individually or through a
                  pool and earn upfront fees backed by locked loan collateral
                  and automated repayment at expiry.
                </p>
              </div>
              <button
                onClick={() => onLaunchApp('intents')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-400 hover:text-indigo-300 transition cursor-pointer w-fit"
              >
                <Target className="w-3.5 h-3.5" />
                Browse open intents
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* For Institutions */}
      <section
        id="institutions"
        className="scroll-mt-20 py-24 max-w-5xl mx-auto px-4 sm:px-6 w-full"
      >
        <div className="max-w-2xl mb-14">
          <div className="flex items-center gap-2 mb-2">
            <div className="text-xs font-mono uppercase tracking-wider text-indigo-400">
              For institutions
            </div>
            {renderSectionLink('institutions', 'For institutions')}
          </div>
          <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
            On-demand protection for treasuries, funds, and trading desks.
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 mt-3 leading-relaxed">
            Bridge banking-hour gaps, macro volatility windows, and multisig
            execution timelines without unwinding core positions or keeping
            excess idle capital on standby.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#12141a] border border-zinc-800/80 rounded-2xl p-7">
            <div className="w-9 h-9 rounded-xl bg-indigo-500/12 border border-indigo-500/25 flex items-center justify-center mb-4">
              <CalendarClock className="w-4 h-4 text-indigo-400" />
            </div>
            <h3 className="text-base font-semibold text-white mb-2">
              Weekend &amp; banking-hour coverage
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              When wire rails, prime brokers, and fiat settlement windows are
              closed over weekends or holidays, enable 2–3 day protection so
              thin-liquidity wicks cannot liquidate positions before Monday
              funding arrives.
            </p>
          </div>

          <div className="bg-[#12141a] border border-zinc-800/80 rounded-2xl p-7">
            <div className="w-9 h-9 rounded-xl bg-indigo-500/12 border border-indigo-500/25 flex items-center justify-center mb-4">
              <Activity className="w-4 h-4 text-indigo-400" />
            </div>
            <h3 className="text-base font-semibold text-white mb-2">
              Macro &amp; economic event windows
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Ring-fence leveraged vaults ahead of FOMC decisions, CPI releases,
              earnings catalysts, or major token unlocks with bounded-duration
              buffers—without paying punitive options spreads or selling
              collateral.
            </p>
          </div>

          <div className="bg-[#12141a] border border-zinc-800/80 rounded-2xl p-7">
            <div className="w-9 h-9 rounded-xl bg-indigo-500/12 border border-indigo-500/25 flex items-center justify-center mb-4">
              <Building2 className="w-4 h-4 text-indigo-400" />
            </div>
            <h3 className="text-base font-semibold text-white mb-2">
              Custody &amp; governance rebalancing buffer
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Give DAO treasuries, MPC custodians, and multi-party risk
              committees deterministic runway (up to 14 days) to approve
              collateral top-ups or refinancings without forced market sales.
            </p>
          </div>

          <div className="bg-[#12141a] border border-zinc-800/80 rounded-2xl p-7">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/12 border border-emerald-500/25 flex items-center justify-center mb-4">
              <Landmark className="w-4 h-4 text-emerald-400" />
            </div>
            <h3 className="text-base font-semibold text-white mb-2">
              Curated pools &amp; syndicated underwriting
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Deploy idle institutional stablecoins into permissioned-parameter
              Underwriter Pools or syndicate large Fill-or-Kill intents—earning
              upfront fees backed by contract-enforced encumbrance and automated
              expiry settlement.
            </p>
          </div>
        </div>

        <div className="mt-8 p-5 sm:p-6 rounded-2xl bg-[#12141a] border border-zinc-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="text-sm font-semibold text-white">
              Model institutional fees and underwriting yields
            </div>
            <p className="text-xs text-zinc-400 mt-0.5">
              Compare net borrower cost against target underwriter APR across
              short event windows.
            </p>
          </div>
          <button
            onClick={() => onLaunchApp('apr')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white transition cursor-pointer shrink-0"
          >
            Open APR Simulator
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* FAQ Section */}
      <section
        id="faq"
        className="scroll-mt-20 border-t border-zinc-800/70 bg-[#0d0f14] py-24 w-full"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="mb-12 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="text-xs font-mono uppercase tracking-wider text-indigo-400">
              FAQ
            </div>
            {renderSectionLink('faq', 'FAQ')}
          </div>
          <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
            Frequently asked questions
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className="bg-[#12141a] border border-zinc-800/80 rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-zinc-900/40 transition"
                >
                  <span className="text-sm sm:text-base font-medium text-white">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-zinc-400 shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-zinc-400 leading-relaxed border-t border-zinc-800/60 pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
        </div>
      </section>

      {/* Team Section */}
      <section
        id="team"
        className="scroll-mt-20 py-24 max-w-5xl mx-auto px-4 sm:px-6 w-full"
      >
        <div className="flex items-center gap-2.5 mb-10">
          <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
            Team
          </h2>
          {renderSectionLink('team', 'Team')}
        </div>

        <div className="border-t border-zinc-800/70 pt-8 max-w-2xl">
          <div className="flex items-center justify-between gap-4 mb-3">
            <h3 className="text-lg font-semibold text-white">
              Sridhar Ganesan
            </h3>
            <a
              href="https://www.linkedin.com/in/sridhar-ganesan-b10902284/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Sridhar Ganesan on LinkedIn"
              title="LinkedIn"
              className="inline-flex items-center justify-center p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-900 border border-zinc-800/80 transition shrink-0"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>

          <p className="text-sm text-zinc-400 leading-relaxed">
            17+ years of software development experience, in crypto since 2016.
            Built a stablecoin protocol from scratch and deployed it on Ethereum
            mainnet in early 2025. Developed{' '}
            <a
              href="https://ilumina.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-400 hover:text-indigo-300 transition"
            >
              ilumina.dev
            </a>{' '}
            (a smart contract simulation tool) and{' '}
            <a
              href="https://eigenarc.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-400 hover:text-indigo-300 transition"
            >
              eigenarc.com
            </a>{' '}
            (encrypted forms for businesses).
          </p>
        </div>
      </section>

      {/* Bottom CTA & Footer */}
      <footer className="border-t border-zinc-800/70 py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                if (window.location.hash) {
                  window.history.replaceState(null, '', '/');
                }
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-block mb-1.5 hover:opacity-90 transition"
              title="tap3p Home"
            >
              <Tap3pLogo size={24} />
            </a>
            <p className="text-xs text-zinc-500">
              tap3p.org · Tap into third-party capital.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onOpenWhitepaper}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium text-zinc-300 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 transition cursor-pointer"
            >
              <FileText className="w-4 h-4 text-zinc-400" />
              Whitepaper
            </button>
            <button
              onClick={() => onLaunchApp('borrower')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 text-white transition cursor-pointer"
            >
              Launch Simulator
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
