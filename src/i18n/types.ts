export type Locale = "en" | "ko";

export const LOCALES: Locale[] = ["en", "ko"];

export const LOCALE_LABELS: Record<Locale, string> = {
  en: "EN",
  ko: "한국어",
};

export interface Dictionary {
  nav: {
    about: string;
    services: string;
    experience: string;
    insurance: string;
    emergency: string;
    book: string;
    home: string;
    menuOpen: string;
    menuClose: string;
  };
  services: {
    veneers: string;
    implants: string;
    invisalign: string;
    botox: string;
    crown: string;
    whitening: string;
    preventive: string;
    emergency: string;
    family: string;
  };
  footer: {
    services: string;
    practice: string;
    contact: string;
    address: string;
    bilingual: string;
    formerly: string;
    experienceLink: string;
    teamLink: string;
    insuranceLink: string;
    nyc: string;
    bookLink: string;
    rights: string;
  };
  inProgress: string;
}
