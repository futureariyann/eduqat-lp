import React from "react";
import type { Audience } from "../data/audiences";

export function PainPoints({ audience }: { audience: Audience }) {
  return (
    <section className="bg-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-32 py-[96px]">
        <div className="flex flex-col items-center gap-8">
          <div className="flex flex-col items-center gap-4 text-center">
            <p className="text-[14px] font-semibold uppercase tracking-[0.7px] text-[#90A1B9]">
              {audience.painEyebrow}
            </p>
            <h2 className="text-[#252A3C] text-[32px] sm:text-[40px] lg:text-[48px] leading-[1.1] tracking-[0.432px] max-w-[720px]">
              <span className="block font-normal">{audience.painHeadingLead}</span>
              <span className="block font-semibold">{audience.painHeadingTail}</span>
            </h2>
          </div>

          <div
            className="relative w-full max-w-[1099px] rounded-[16px] p-8 lg:p-12 grid grid-cols-1 md:grid-cols-3 gap-6"
            style={{
              backgroundImage:
                "radial-gradient(circle at 60% 40%, rgba(25,162,168,0.18) 0%, rgba(0,0,0,0) 55%), linear-gradient(90deg, rgb(15,23,43) 0%, rgb(15,23,43) 100%)",
              boxShadow: "0 25px 25px rgba(0,0,0,0.25)",
            }}
          >
            {audience.painQuotes.map((q, i) => (
              <div
                key={i}
                className={`flex flex-col gap-3.5 ${
                  i > 0 ? "md:pl-10 md:border-l md:border-[#1D293D]" : ""
                }`}
              >
                <p className="text-[#19A2A8] text-[11px] font-bold uppercase tracking-[2px]">
                  {q.role}
                </p>
                <p className="text-white text-[18px] lg:text-[20px] font-semibold leading-[1.4] tracking-[0.18px]">
                  {q.quote}
                </p>
                <p className="text-[#CAD5E2] text-[15px] lg:text-[16px] leading-[1.4] tracking-[0.144px]">
                  {q.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
