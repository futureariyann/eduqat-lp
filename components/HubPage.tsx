import React from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { audiences, audienceOrder } from "../data/audiences";
import {
  audienceIconMap,
  ArrowRightIcon,
  SparklesIcon,
  ShieldIcon,
  DashboardIcon,
} from "./icons";

const cardThemes = [
  {
    bg: "bg-gradient-to-br from-[#EDF8F9] to-white",
    iconBg: "bg-[#19A2A8]",
    border: "border-[#DFE5EE]",
  },
  {
    bg: "bg-gradient-to-br from-[#FFF4E5] to-white",
    iconBg: "bg-[#F59E0B]",
    border: "border-[#DFE5EE]",
  },
  {
    bg: "bg-gradient-to-br from-[#F4EAFF] to-white",
    iconBg: "bg-[#7C3AED]",
    border: "border-[#DFE5EE]",
  },
  {
    bg: "bg-gradient-to-br from-[#E0F2FE] to-white",
    iconBg: "bg-[#0284C7]",
    border: "border-[#DFE5EE]",
  },
];

export function HubPage() {
  return (
    <>
      <Header />
      <main>
        <section className="relative bg-white overflow-hidden">
          <div
            aria-hidden
            className="absolute inset-0 pointer-events-none opacity-40"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(25,162,168,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(25,162,168,0.06) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
              maskImage:
                "radial-gradient(ellipse at center top, black 30%, transparent 75%)",
              WebkitMaskImage:
                "radial-gradient(ellipse at center top, black 30%, transparent 75%)",
            }}
          />
          <div className="relative max-w-[1440px] mx-auto px-6 lg:px-16 pt-[80px] lg:pt-[120px] pb-16">
            <div className="max-w-[800px] mx-auto text-center flex flex-col gap-6">
              <p className="text-[14px] font-semibold uppercase tracking-[0.7px] text-[#19A2A8]">
                Solutions
              </p>
              <h1 className="text-[#252A3C] text-[40px] sm:text-[48px] lg:text-[58px] leading-[1.1] tracking-[0.432px]">
                <span className="block font-normal">Choose the training program</span>
                <span className="block font-semibold">your business needs.</span>
              </h1>
              <p className="text-[#5D5F61] text-[18px] lg:text-[20px] leading-[1.4] tracking-[0.18px]">
                Eduqat powers training across every audience — from new hires to global
                enterprises. Pick the path that matches your goal.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white pb-16">
          <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {audienceOrder.map((key, i) => {
                const a = audiences[key];
                const Icon = audienceIconMap[a.iconKey];
                const theme = cardThemes[i % cardThemes.length];
                return (
                  <a
                    key={a.slug}
                    href={`/solutions/${a.slug}`}
                    className={`group relative rounded-[24px] ${theme.bg} border ${theme.border} p-8 lg:p-10 hover:shadow-xl transition`}
                  >
                    <div
                      className={`inline-flex items-center justify-center w-14 h-14 rounded-[16px] ${theme.iconBg} text-white shadow-md`}
                    >
                      <Icon className="w-7 h-7" />
                    </div>
                    <h3 className="mt-6 text-[24px] lg:text-[28px] font-semibold text-[#252A3C] leading-[1.2]">
                      {a.navTitle}
                    </h3>
                    <p className="mt-2 text-[16px] text-[#5D5F61] leading-[1.5]">
                      {a.navBlurb}
                    </p>
                    <p className="mt-6 text-[15px] text-[#252A3C] leading-[1.5] max-w-md">
                      {a.sub}
                    </p>
                    <div className="mt-8 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#252A3C] group-hover:text-[#19A2A8] group-hover:gap-3 transition-all">
                      Learn more
                      <ArrowRightIcon className="w-4 h-4" />
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-[#F8F9FB]">
          <div className="max-w-[1440px] mx-auto px-6 lg:px-32 py-[96px]">
            <div className="flex flex-col items-center gap-14">
              <div className="flex flex-col items-center gap-4 text-center max-w-[720px]">
                <p className="text-[14px] font-semibold uppercase tracking-[0.7px] text-[#19A2A8]">
                  Why Eduqat
                </p>
                <h2 className="text-[#252A3C] text-[32px] sm:text-[40px] lg:text-[48px] leading-[1.1] tracking-[0.432px] font-semibold">
                  One platform behind every training program.
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 w-full">
                <Pillar
                  Icon={SparklesIcon}
                  title="AI-powered, end to end"
                  blurb="From course creation to grading and student support — AI does the heavy lifting so your team can focus on outcomes."
                />
                <Pillar
                  Icon={DashboardIcon}
                  title="All-in-one platform"
                  blurb="Authoring, hosting, payments, analytics, and admin — under one login. No stitching tools together."
                />
                <Pillar
                  Icon={ShieldIcon}
                  title="Proven at any scale"
                  blurb="From 10 learners to 100,000 — across creators, SMBs, and enterprises — Eduqat scales with your program."
                />
              </div>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden">
          <div
            className="relative px-6 lg:px-32 py-[100px] lg:py-[148px]"
            style={{
              backgroundImage:
                "radial-gradient(ellipse at 75% 30%, rgba(25,162,168,0.10) 0%, rgba(0,0,0,0) 55%), radial-gradient(ellipse at 45% 50%, rgba(25,162,168,0.18) 0%, rgba(0,0,0,0) 60%), linear-gradient(90deg, rgb(10,20,21) 0%, rgb(10,20,21) 100%)",
            }}
          >
            <div
              aria-hidden
              className="absolute inset-0 pointer-events-none opacity-30"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(25,162,168,0.10) 1px, transparent 1px), linear-gradient(to bottom, rgba(25,162,168,0.10) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />
            <div className="relative max-w-[896px] mx-auto flex flex-col items-center gap-10 text-center">
              <h2 className="text-white text-[32px] sm:text-[40px] lg:text-[48px] leading-[1.1] tracking-[0.432px]">
                <span className="block font-normal">Ready to start training</span>
                <span className="block font-medium">the right way?</span>
              </h2>
              <p className="text-[#C4C4C4] text-[18px] lg:text-[20px] leading-[1.4] tracking-[0.18px] max-w-[522px]">
                Pick the solution above, or talk to us about a custom rollout for your team.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-3">
                <a
                  href="https://app.eduqat.com/signup"
                  className="inline-flex items-center justify-center bg-[#19A2A8] text-white rounded-[8px] h-[60px] px-[23px] text-[20px] font-medium tracking-[0.18px] hover:bg-[#148a8f] transition"
                  style={{
                    boxShadow:
                      "0 20px 12.5px rgba(25,162,168,0.25), 0 8px 5px rgba(25,162,168,0.25)",
                  }}
                >
                  Start free trial →
                </a>
                <a
                  href="mailto:sales@eduqat.com"
                  className="inline-flex items-center justify-center bg-transparent border-2 border-white/20 text-white rounded-[8px] h-[60px] px-[23px] text-[20px] font-medium tracking-[0.18px] hover:bg-white/10 hover:border-white/40 transition"
                >
                  Talk to sales
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function Pillar({
  Icon,
  title,
  blurb,
}: {
  Icon: React.ComponentType<{ className?: string }>;
  title: string;
  blurb: string;
}) {
  return (
    <div className="rounded-[16px] bg-white border border-[#DFE5EE] p-7">
      <span className="inline-flex items-center justify-center w-12 h-12 rounded-[12px] bg-[#EDF8F9] text-[#19A2A8]">
        <Icon className="w-6 h-6" />
      </span>
      <h3 className="mt-5 text-[18px] font-semibold text-[#252A3C]">{title}</h3>
      <p className="mt-2 text-[15px] text-[#5D5F61] leading-[1.5]">{blurb}</p>
    </div>
  );
}
