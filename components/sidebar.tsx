"use client";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function Sidebar() {
  const [active, setActive] = useState("Home");

  const links = [
    "Home",
    "Stages & Checklist",
    "Upload Docs",
    "Preferred Vendors",
    "Tech Stack",
    "Targets",
    "Zee Sales Targets",
    "MAI Settings",
    "Pending Questions",
  ];

  return (
    <aside
      className="h-16 md:h-screen w-full md:w-64 bg-gradient-to-b from-[#00324c] to-[#015577] text-white flex flex-row md:flex-col px-2 md:px-4 py-2 md:py-6 shadow-lg"
    >
      {/* Logo */}
      <div className="flex items-center justify-center mb-2 md:mb-8">
        <div className="bg-white/10 px-2 md:px-4 py-1 md:py-2 rounded-lg">
          <span className="text-base md:text-lg font-bold tracking-wide">
            WeframeTech
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 flex flex-row md:flex-col gap-1 md:gap-2 overflow-x-auto md:overflow-x-visible">
        {links.map((link) => (
          <button
            key={link}
            onClick={() => setActive(link)}
            className={cn(
              "flex items-center justify-between px-2 md:px-3 py-1 md:py-2 rounded-md text-xs md:text-sm font-medium transition-all",
              active === link
                ? "bg-[#0ea5e9] text-white shadow-sm"
                : "hover:bg-white/10 text-gray-200"
            )}
          >
            <span>{link}</span>
            {link === "Pending Questions" && (
              <span className="ml-2 flex h-4 w-4 md:h-5 md:w-5 items-center justify-center rounded-full bg-white/20 text-xs">
                3
              </span>
            )}
          </button>
        ))}
      </nav>
    </aside>
  );
}
