import React from "react";
import type { Audience } from "../data/audiences";
import { audienceIconMap } from "./icons";

export function Hero({ audience }: { audience: Audience }) {
  const Icon = audienceIconMap[audience.iconKey];
  return (
    <section className="relative bg-white overflow-hidden">
      <GridBackdrop />
      <div className="relative max-w-[1440px] mx-auto px-6 lg:px-16 pt-[64px] lg:pt-[98px] pb-[56px]">
        <div className="flex flex-col items-center gap-8">
          <div className="flex flex-col items-center gap-6 max-w-[848px] w-full">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#EDF8F9] text-[#19A2A8] text-[11px] font-bold tracking-[2px]">
              <Icon className="w-4 h-4" />
              {audience.eyebrow}
            </div>

            <h1 className="text-center font-normal tracking-[0.432px] text-[#252A3C] text-[36px] sm:text-[44px] lg:text-[58px] leading-[1.1]">
              <span className="block">{audience.h1Lead}</span>
              <span className="block font-semibold">{audience.h1Highlight}</span>
              <span className="block">{audience.h1Tail}</span>
            </h1>

            <p className="text-center text-[#5D5F61] text-[18px] lg:text-[20px] leading-[1.4] tracking-[0.18px] max-w-[624px]">
              {audience.sub}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 mt-2">
            <a
              href={audience.primaryCta.href}
              className="inline-flex items-center justify-center bg-[#19A2A8] text-white rounded-[8px] h-[60px] px-[23px] text-[20px] font-medium tracking-[0.18px] hover:bg-[#148a8f] transition"
              style={{
                boxShadow:
                  "0 4px 3px rgba(25,162,168,0.2), 0 2px 2px rgba(25,162,168,0.2)",
              }}
            >
              {audience.primaryCta.label}
            </a>
            <a
              href={audience.secondaryCta.href}
              className="inline-flex items-center justify-center bg-white border-2 border-[#252A3C] text-[#252A3C] rounded-[8px] h-[60px] px-[23px] text-[20px] font-medium tracking-[0.18px] hover:bg-[#252A3C] hover:text-white transition"
            >
              {audience.secondaryCta.label}
            </a>
          </div>

          <p className="flex items-center gap-1 text-[#8189A2] text-[16px] tracking-[0.18px]">
            <span>Trusted by</span>
            <span
              className="font-semibold bg-clip-text text-transparent"
              style={{
                backgroundImage: "linear-gradient(156deg, #19A2A8 17%, #0D6B70 100%)",
              }}
            >
              17,946
            </span>
            <span>training teams worldwide.</span>
          </p>

          <DashboardMock audience={audience} />
        </div>
      </div>
    </section>
  );
}

function GridBackdrop() {
  return (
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
  );
}

function DashboardMock({ audience }: { audience: Audience }) {
  return (
    <div className="mt-10 lg:mt-14 w-full max-w-[1099px] flex flex-col lg:flex-row gap-6 items-stretch p-4 rounded-[32px] border border-[#DFE5EE] bg-white">
      <ExperienceCard />
      <CoursePlayerCard audience={audience} />
    </div>
  );
}

function ExperienceCard() {
  const items = [
    {
      tone: "bg-[#EEF2FF]",
      tag: "AI Voice",
      desc: "Speak with an AI character in real time. Perfect for practicing sales calls.",
      glyph: "🎤",
    },
    {
      tone: "bg-[#EDF8F9]",
      tag: "AI Text",
      desc: "A personalized AI that interacts with learners through chat, adapting its role to whatever the moment needs.",
      glyph: "💬",
    },
    {
      tone: "bg-[#FAF5FF]",
      tag: "AI Survey",
      desc: "Analyzes each learner's responses and returns a personalized message, with insight written just for them.",
      glyph: "📊",
    },
    {
      tone: "bg-[#FFFBEB]",
      tag: "AI Self-Assessment",
      desc: "Open-ended prompts for journaling, personal feedback, and growth.",
      glyph: "📝",
    },
  ];
  return (
    <div className="flex-shrink-0 lg:w-[260px] rounded-[16px] border border-[#DFE5EE] overflow-hidden flex flex-col">
      <div className="bg-[#233B67] p-6">
        <p className="text-white text-[16px] font-semibold leading-[1.4]">
          Create the experience of a live AI training session.
        </p>
      </div>
      <div className="bg-white p-4 flex-1 flex flex-col gap-2">
        {items.map((item, i) => (
          <button
            key={i}
            className="flex items-center gap-3 p-2 rounded-[8px] bg-[#F8F9FB] border border-[#DFE5EE] text-left hover:border-[#19A2A8] transition"
          >
            <span
              className={`flex-shrink-0 inline-flex items-center justify-center w-8 h-8 rounded-[12px] text-[14px] ${item.tone}`}
            >
              {item.glyph}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[12px] font-semibold text-[#252A3C]">
                {item.tag}
              </span>
              <span className="block text-[11px] text-[#90A1B9] leading-[1.4] line-clamp-2">
                {item.desc}
              </span>
            </span>
            <svg
              className="w-3 h-3 text-[#90A1B9] flex-shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        ))}
        <button className="mt-2 inline-flex items-center justify-center gap-2 bg-white border border-[#DFE5EE] text-[#252A3C] rounded-[8px] h-[42px] text-[14px] font-medium hover:border-[#19A2A8] hover:text-[#19A2A8] transition">
          ▶ Try it yourself
        </button>
      </div>
    </div>
  );
}

function CoursePlayerCard({ audience }: { audience: Audience }) {
  return (
    <div className="flex-1 rounded-[16px] bg-white border border-[#DFE5EE] overflow-hidden">
      <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-[#F0F2F5] bg-white">
        <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
        <span className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
        <span className="w-3 h-3 rounded-full bg-[#28C840]" />
        <span className="ml-3 text-[12px] text-[#90A1B9] font-mono">
          app.eduqat.com
        </span>
      </div>
      <div className="grid grid-cols-12 min-h-[360px]">
        <aside className="col-span-12 sm:col-span-5 border-r border-[#F0F2F5] bg-[#F8F9FB] p-4 hidden sm:block">
          <p className="text-[12px] font-semibold text-[#252A3C] mb-1">
            {audience.navTitle} 101
          </p>
          <p className="text-[10px] text-[#90A1B9] mb-2">5% complete</p>
          <div className="h-1 rounded-full bg-[#DFE5EE] mb-4 overflow-hidden">
            <div className="h-full bg-[#19A2A8]" style={{ width: "5%" }} />
          </div>
          <div className="space-y-1.5 text-[11px]">
            <SessionItem name="Session 1: Introductions" active />
            <SessionItem name="Video" indent />
            <SessionItem name="AI Chat" indent highlight />
            <SessionItem name="Assignment" indent />
            <SessionItem name="Self-Assessment" indent />
            <SessionItem name="AI Voice" indent />
            <SessionItem name="Survey" indent />
            <SessionItem name="Quiz" indent />
            <SessionItem name="Session 2: Search Engine Optimization (SEO)" />
            <SessionItem name="Session 3: Content Marketing" />
          </div>
        </aside>
        <div className="col-span-12 sm:col-span-7 p-4 flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <p className="text-[11px] text-[#19A2A8] font-semibold border-b-2 border-[#19A2A8] pb-1">
              Content
            </p>
            <div className="flex items-center gap-2">
              <button className="px-3 py-1 rounded-md text-[11px] text-[#252A3C] border border-[#DFE5EE]">
                Previous
              </button>
              <button className="px-3 py-1 rounded-md text-[11px] text-white bg-[#3B82F6]">
                Continue
              </button>
            </div>
          </div>
          <div className="flex-1 rounded-[8px] bg-[#F8F9FB] p-3 relative">
            <p className="text-[11px] text-[#252A3C] font-semibold mb-1">
              Description:
            </p>
            <p className="text-[10px] text-[#5D5F61] leading-[1.4] line-clamp-4">
              In today's training environment, building knowledge faster matters more than
              ever. This lesson covers the foundations every {audience.navTitle.toLowerCase()}{" "}
              program needs to succeed at scale, with practical examples and AI-assisted
              checkpoints along the way.
            </p>
            <div className="absolute right-3 bottom-3 flex flex-col items-center gap-1.5">
              <span className="w-12 h-12 rounded-full bg-white shadow-md flex items-center justify-center">
                <span className="w-10 h-10 rounded-full bg-gradient-to-br from-[#19A2A8] to-[#0D6B70]" />
              </span>
              <p className="text-[10px] font-semibold text-[#252A3C]">Coach Aruna</p>
              <p className="text-[9px] text-[#90A1B9]">⏱ 20 Minutes · 🔄 3× Reset Chat</p>
              <button className="px-2 py-1 rounded-md bg-[#19A2A8] text-white text-[10px] font-semibold">
                💬 Start Chat
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SessionItem({
  name,
  active,
  indent,
  highlight,
}: {
  name: string;
  active?: boolean;
  indent?: boolean;
  highlight?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-2 ${indent ? "pl-3" : ""} ${
        highlight
          ? "bg-[#EDF8F9] text-[#19A2A8] font-semibold rounded px-2 py-1"
          : active
            ? "text-[#252A3C] font-semibold"
            : "text-[#5D5F61]"
      }`}
    >
      <span
        className={`w-1 h-1 rounded-full ${
          highlight ? "bg-[#19A2A8]" : "bg-[#90A1B9]"
        }`}
      />
      <span className="truncate">{name}</span>
    </div>
  );
}
