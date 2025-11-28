"use client";

import { motion } from "framer-motion";
import {
  useCityOptions,
  useExperience,
  useLanguageOptions,
} from "@/components/providers/ExperienceProvider";

const pill =
  "relative px-3 py-1.5 rounded-full text-sm font-medium transition hover:-translate-y-0.5";

export function LanguageCityBar() {
  const { locale, setLocale, city, setCity, cityDetails } = useExperience();
  const languageOptions = useLanguageOptions();
  const cityOptions = useCityOptions();

  return (
    <div className="glass-card flex w-full flex-col gap-2 rounded-2xl p-3 shadow-xl sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-soft-ink/80">
        <span className="h-1.5 w-1.5 rounded-full bg-rose" />
        <span>EN / RU / KZ</span>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          label="Language"
          activeKey={locale}
          onChange={(val) => setLocale(val as typeof locale)}
          options={languageOptions}
        />
        <div className="h-9 w-px bg-soft-ink/15" />
        <ToggleGroup
          label="City"
          activeKey={city}
          onChange={(val) => setCity(val as typeof city)}
          options={cityOptions.map((option) => ({
            value: option.value,
            label: option.label[locale],
          }))}
        />
        <div className="text-xs text-soft-ink/80">
          {cityDetails[city].area[locale]}
        </div>
      </div>
    </div>
  );
}

type ToggleProps = {
  label: string;
  options: { value: string; label: string }[];
  activeKey: string;
  onChange: (value: string) => void;
};

function ToggleGroup({ options, activeKey, onChange }: ToggleProps) {
  return (
    <div className="inline-flex items-center gap-1 rounded-full bg-white/70 p-1 shadow-sm ring-1 ring-soft-ink/10">
      {options.map((option) => {
        const isActive = activeKey === option.value;
        return (
          <button
            key={option.value}
            onClick={() => onChange(option.value)}
            className={`${pill} ${isActive ? "text-ink" : "text-soft-ink/70"}`}
          >
            {isActive && (
              <motion.span
                layoutId="toggle-pill"
                className="absolute inset-0 rounded-full bg-blush/70 shadow"
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
              />
            )}
            <span className="relative">{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
