"use client";

import { useExperience } from "@/components/providers/ExperienceProvider";

const INSTAGRAM_URL = "https://instagram.com";

export function FooterSection() {
  const { cityDetails, locale, buildWhatsAppLink } = useExperience();
  const details = cityDetails.pavlodar;

  return (
    <footer id="contact" className="mt-16 border-t border-[rgba(29,15,24,0.1)] bg-[#fffdfa]">
      <div className="section-shell py-16 sm:py-20 lg:py-24">
        <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.26em] text-[rgba(29,15,24,0.58)] sm:text-xs">
              PERRON RIGOT STUDIO
            </p>
          </div>

          <div className="max-w-xs space-y-2 text-[15px] leading-relaxed text-[rgba(29,15,24,0.7)] md:text-right">
            <p>{details.label[locale]}, Kazakhstan</p>
            <p>
              <a
                href={`tel:${details.phone}`}
                className="transition hover:text-[rgba(29,15,24,0.92)]"
              >
                {details.phone}
              </a>
            </p>

            <div className="pt-4 text-[14px]">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="block transition hover:text-[rgba(29,15,24,0.92)]"
              >
                Instagram
              </a>
              <a
                href={buildWhatsAppLink("Hello! I want to book a visit.")}
                target="_blank"
                rel="noreferrer"
                className="mt-1 block transition hover:text-[rgba(29,15,24,0.92)]"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        <p className="mt-12 text-[11px] tracking-[0.08em] text-[rgba(29,15,24,0.42)] sm:mt-14">
          © 2026 Perron Rigot Studio
        </p>
      </div>
    </footer>
  );
}

