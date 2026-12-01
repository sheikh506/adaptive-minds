"use client";

import { useState } from "react";
import MatterThermalLab from "./MatterThermalLab";
import BotanyGrowthLab from "./BotanyGrowthLab";
import SolarOrbitLab from "./SolarOrbitLab";
import { Sparkles, Thermometer, Sprout, Sun, Compass, CheckCircle2 } from "lucide-react";
import { playSfx } from "@/components/fun/sfx";

interface Props {
  initialTab?: "matter" | "botany" | "space" | "missions";
}

export default function DiscoveryHub({ initialTab = "matter" }: Props) {
  const [activeTab, setActiveTab] = useState<"matter" | "botany" | "space" | "missions">(initialTab);

  const handleTab = (t: "matter" | "botany" | "space" | "missions") => {
    setActiveTab(t);
    playSfx("tap");
  };

  return (
    <div className="space-y-6">
      {/* Navigation Tab Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 bg-white p-2 rounded-2xl border border-gray-200 shadow-xs">
        {[
          { id: "matter", label: "States of Matter 🧊💧💨", icon: Thermometer },
          { id: "botany", label: "Plant Life & Botany 🌱🌻", icon: Sprout },
          { id: "space", label: "Solar Orbit & Space ☀️🌍🌙", icon: Sun },
          { id: "missions", label: "Hands-On Field Missions 🧭", icon: Compass },
        ].map((tab) => {
          const isCurrent = activeTab === tab.id;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleTab(tab.id as any)}
              className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-all whitespace-nowrap ${
                isCurrent
                  ? "bg-brand-500 text-white shadow-sm font-extrabold"
                  : "bg-gray-50 text-gray-700 hover:bg-gray-100"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Views */}
      {activeTab === "matter" && <MatterThermalLab />}
      {activeTab === "botany" && <BotanyGrowthLab />}
      {activeTab === "space" && <SolarOrbitLab />}
    </div>
  );
}
