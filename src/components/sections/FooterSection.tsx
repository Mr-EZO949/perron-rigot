"use client";

import { useExperience } from "@/components/providers/ExperienceProvider";

const INSTAGRAM_URL = "https://www.instagram.com/perron_rigot_albina/";

export function FooterSection() {
  const { cityDetails, locale, buildWhatsAppLink } = useExperience();
  const details = cityDetails.pavlodar;
  const countryLabel = locale === "ru" ? "Казахстан" : locale === "kz" ? "Қазақстан" : "Kazakhstan";
  const whatsappPrefill =
    locale === "ru"
      ? "Здравствуйте! Хочу записаться."
      : locale === "kz"
        ? "Сәлеметсіз бе! Жазылғым келеді."
        : "Hello! I want to book a visit.";
  const instagramLabel = locale === "ru" ? "Инстаграм" : locale === "kz" ? "Инстаграм" : "Instagram";
  const whatsappLabel = locale === "ru" ? "WhatsApp" : locale === "kz" ? "WhatsApp" : "WhatsApp";

  return (
    <footer id="contact" className="border-t border-[rgba(29,15,24,0.1)] bg-[#fffdfa]">
      <div className="section-shell py-16 sm:py-20 lg:py-24">
        <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.26em] text-[rgba(29,15,24,0.58)] sm:text-xs">
              ALBINA CENTER
            </p>
          </div>

          <div className="max-w-xs space-y-2 text-[15px] leading-relaxed text-[rgba(29,15,24,0.7)] md:text-right">
            <p>
              {details.label[locale]}, {countryLabel}
            </p>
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
                {instagramLabel}
              </a>
              <a
                href={buildWhatsAppLink(whatsappPrefill)}
                target="_blank"
                rel="noreferrer"
                className="mt-1 block transition hover:text-[rgba(29,15,24,0.92)]"
              >
                {whatsappLabel}
              </a>
            </div>
          </div>
        </div>

        <p className="mt-12 text-[11px] tracking-[0.08em] text-[rgba(29,15,24,0.42)] sm:mt-14">
          © 2026 Albina Center
        </p>
      </div>
    </footer>
  );
}
