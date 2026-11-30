"use client";

import { useState } from "react";
import { BriefcaseBusiness, Handshake, Store } from "lucide-react";
import ServiceMarketplace from "@/components/marketplace/service-marketplace";
import { useMyProfile } from "@/hooks/queries/profile-queries";

export default function ServicesPage() {
  const [activeView, setActiveView] = useState("services");
  const profileQuery = useMyProfile();
  const role = profileQuery.data?.data?.user?.role;
  const views = [
    { id: "services", label: "Browse services", icon: Store },
    ...(role === "freelancer"
      ? [{ id: "my-services", label: "My services", icon: BriefcaseBusiness }]
      : []),
    { id: "requests", label: "Hiring requests", icon: Handshake },
  ];

  return (
    <div className="space-y-6 text-[#F8FAFC]">
      <header>
        <p className="text-sm font-medium text-[#C4B5FD]">SERVICE MARKETPLACE</p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
          Services
        </h1>
        <p className="mt-2 text-sm text-[#A1A1AA]">
          Browse services, publish your own offering, and manage hiring requests.
        </p>
      </header>

      <nav
        aria-label="Services sections"
        className="flex flex-wrap gap-2 border-b border-[#393044] pb-3"
      >
        {views.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            aria-pressed={activeView === id}
            onClick={() => setActiveView(id)}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition ${
              activeView === id
                ? "bg-violet-500/15 text-violet-100"
                : "text-[#A1A1AA] hover:bg-[#211D2C] hover:text-white"
            }`}
          >
            <Icon size={16} aria-hidden="true" />
            {label}
          </button>
        ))}
      </nav>

      <ServiceMarketplace view={activeView} />
    </div>
  );
}
