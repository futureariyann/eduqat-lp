import React, { useState } from "react";
import { audiences, audienceOrder } from "../data/audiences";
import { audienceIconMap, ChevronDownIcon, ArrowRightIcon } from "./icons";

export function Header({ activeSlug }: { activeSlug?: string }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(true);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[#DFE5EE]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        <div className="flex items-center justify-between h-[84px]">
          <a href="/solutions" className="flex items-center gap-2">
            <span className="text-[22px] font-semibold tracking-tight text-[#19A2A8]">
              eduqat
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-[38px] absolute left-1/2 -translate-x-1/2">
            <a href="#" className="text-[14px] font-medium text-[#252A3C] hover:text-[#19A2A8]">
              Home
            </a>
            <div className="relative group">
              <button
                className="text-[14px] font-medium text-[#252A3C] hover:text-[#19A2A8] inline-flex items-center gap-1.5"
                aria-haspopup="true"
              >
                Solutions
                <ChevronDownIcon className="w-3.5 h-3.5 transition-transform group-hover:rotate-180" />
              </button>
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 hidden group-hover:block">
                <MegaMenu activeSlug={activeSlug} />
              </div>
            </div>
            <a href="#" className="text-[14px] font-medium text-[#252A3C] hover:text-[#19A2A8] inline-flex items-center gap-1.5">
              Features
              <ChevronDownIcon className="w-3.5 h-3.5" />
            </a>
            <a href="#" className="text-[14px] font-medium text-[#252A3C] hover:text-[#19A2A8] inline-flex items-center gap-1.5">
              Pricing
              <ChevronDownIcon className="w-3.5 h-3.5" />
            </a>
            <a href="#" className="text-[14px] font-medium text-[#252A3C] hover:text-[#19A2A8]">
              Contact us
            </a>
          </nav>

          <div className="hidden lg:flex items-center gap-[15px]">
            <a
              href="#"
              className="inline-flex items-center justify-center bg-white border-2 border-[#252A3C] text-[#252A3C] rounded-[8px] h-[42px] px-4 text-[14px] font-medium hover:bg-[#252A3C] hover:text-white transition"
            >
              Sign in
            </a>
            <a
              href="https://app.eduqat.com/signup"
              className="inline-flex items-center justify-center bg-[#19A2A8] text-white rounded-[8px] h-[42px] px-4 text-[14px] font-medium hover:bg-[#148a8f] transition"
            >
              Start free trial →
            </a>
          </div>

          <button
            className="lg:hidden p-2 -mr-2 text-[#252A3C]"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              {mobileOpen ? <path d="M6 6l12 12M6 18L18 6" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="lg:hidden border-t border-[#DFE5EE] bg-white">
          <div className="px-4 py-4 space-y-1">
            <a href="#" className="block px-3 py-2.5 text-[15px] font-medium text-[#252A3C]">
              Home
            </a>
            <button
              onClick={() => setMobileSolutionsOpen((v) => !v)}
              className="w-full flex items-center justify-between px-3 py-2.5 text-[15px] font-medium text-[#252A3C]"
              aria-expanded={mobileSolutionsOpen}
            >
              Solutions
              <ChevronDownIcon className={`w-4 h-4 transition-transform ${mobileSolutionsOpen ? "rotate-180" : ""}`} />
            </button>
            {mobileSolutionsOpen ? (
              <div className="pl-3 pb-2 space-y-1">
                {audienceOrder.map((key) => {
                  const a = audiences[key];
                  const Icon = audienceIconMap[a.iconKey];
                  return (
                    <a
                      key={a.slug}
                      href={`/solutions/${a.slug}`}
                      className={`flex items-start gap-3 px-3 py-2.5 rounded-lg ${
                        activeSlug === a.slug ? "bg-[#EDF8F9]" : "hover:bg-[#F8F9FB]"
                      }`}
                    >
                      <span className="flex-shrink-0 w-9 h-9 rounded-lg bg-[#EDF8F9] text-[#19A2A8] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[14px] font-semibold text-[#252A3C]">{a.navTitle}</span>
                        <span className="block text-[12px] text-[#5D5F61]">{a.navBlurb}</span>
                      </span>
                    </a>
                  );
                })}
                <a
                  href="/solutions"
                  className="block px-3 py-2 text-[14px] font-semibold text-[#19A2A8]"
                >
                  See all solutions →
                </a>
              </div>
            ) : null}
            <a href="#" className="block px-3 py-2.5 text-[15px] font-medium text-[#252A3C]">
              Features
            </a>
            <a href="#" className="block px-3 py-2.5 text-[15px] font-medium text-[#252A3C]">
              Pricing
            </a>
            <a href="#" className="block px-3 py-2.5 text-[15px] font-medium text-[#252A3C]">
              Contact us
            </a>
            <div className="pt-3 border-t border-[#DFE5EE] mt-3 space-y-2">
              <a
                href="#"
                className="block w-full text-center bg-white border-2 border-[#252A3C] text-[#252A3C] rounded-[8px] h-[42px] leading-[38px] text-[14px] font-medium"
              >
                Sign in
              </a>
              <a
                href="https://app.eduqat.com/signup"
                className="block w-full text-center bg-[#19A2A8] text-white rounded-[8px] h-[42px] leading-[42px] text-[14px] font-medium"
              >
                Start free trial →
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}

function MegaMenu({ activeSlug }: { activeSlug?: string }) {
  return (
    <div className="bg-white border border-[#DFE5EE] rounded-[16px] shadow-2xl shadow-[#252A3C]/10 p-3 w-[680px]">
      <div className="px-4 pt-3 pb-3">
        <p className="text-[11px] font-bold uppercase tracking-[2px] text-[#19A2A8]">
          Perfect for your goal
        </p>
      </div>
      <div className="grid grid-cols-2 gap-1 px-1 pb-2">
        {audienceOrder.map((key) => {
          const a = audiences[key];
          const Icon = audienceIconMap[a.iconKey];
          const isActive = activeSlug === a.slug;
          return (
            <a
              key={a.slug}
              href={`/solutions/${a.slug}`}
              className={`group/item flex items-start gap-3 p-3 rounded-[12px] transition ${
                isActive ? "bg-[#EDF8F9]" : "hover:bg-[#F8F9FB]"
              }`}
            >
              <span
                className={`flex-shrink-0 w-10 h-10 rounded-[12px] flex items-center justify-center transition ${
                  isActive
                    ? "bg-[#19A2A8] text-white"
                    : "bg-[#EDF8F9] text-[#19A2A8] group-hover/item:bg-[#19A2A8] group-hover/item:text-white"
                }`}
              >
                <Icon className="w-5 h-5" />
              </span>
              <div className="min-w-0">
                <div className="text-[14px] font-semibold text-[#252A3C] leading-tight">
                  {a.navTitle}
                </div>
                <div className="text-[12px] text-[#5D5F61] mt-0.5 leading-snug">
                  {a.navBlurb}
                </div>
              </div>
            </a>
          );
        })}
      </div>
      <div className="border-t border-[#DFE5EE] px-4 py-3">
        <a
          href="/solutions"
          className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#19A2A8] hover:text-[#148a8f]"
        >
          See all solutions
          <ArrowRightIcon className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}
