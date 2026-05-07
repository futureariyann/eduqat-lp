import React from "react";
import { audiences, audienceOrder } from "../data/audiences";

export function Footer() {
  return (
    <footer className="bg-white border-t border-[#DFE5EE]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16 py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          <div className="col-span-2 md:col-span-1">
            <a href="/solutions" className="inline-flex items-center">
              <span className="text-[22px] font-semibold tracking-tight text-[#19A2A8]">
                eduqat
              </span>
            </a>
            <p className="text-[14px] text-[#5D5F61] leading-[1.5] mt-4 max-w-xs">
              Build & sell AI learning experiences that teach 24/7.
            </p>
          </div>
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[1.5px] text-[#8189A2] mb-4">
              Solutions
            </p>
            <ul className="space-y-3">
              {audienceOrder.map((key) => (
                <li key={key}>
                  <a
                    href={`/solutions/${audiences[key].slug}`}
                    className="text-[14px] text-[#252A3C] hover:text-[#19A2A8]"
                  >
                    {audiences[key].navTitle}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[1.5px] text-[#8189A2] mb-4">
              Product
            </p>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-[14px] text-[#252A3C] hover:text-[#19A2A8]">
                  Features
                </a>
              </li>
              <li>
                <a href="#" className="text-[14px] text-[#252A3C] hover:text-[#19A2A8]">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#" className="text-[14px] text-[#252A3C] hover:text-[#19A2A8]">
                  Templates
                </a>
              </li>
              <li>
                <a href="#" className="text-[14px] text-[#252A3C] hover:text-[#19A2A8]">
                  Integrations
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[1.5px] text-[#8189A2] mb-4">
              Company
            </p>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-[14px] text-[#252A3C] hover:text-[#19A2A8]">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="text-[14px] text-[#252A3C] hover:text-[#19A2A8]">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="text-[14px] text-[#252A3C] hover:text-[#19A2A8]">
                  Contact
                </a>
              </li>
              <li>
                <a
                  href="mailto:sales@eduqat.com"
                  className="text-[14px] text-[#252A3C] hover:text-[#19A2A8]"
                >
                  Sales
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-[#DFE5EE] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[12px] text-[#8189A2]">© 2026 Eduqat. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-[12px] text-[#8189A2] hover:text-[#252A3C]">
              Privacy
            </a>
            <a href="#" className="text-[12px] text-[#8189A2] hover:text-[#252A3C]">
              Terms
            </a>
            <a href="#" className="text-[12px] text-[#8189A2] hover:text-[#252A3C]">
              Security
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
