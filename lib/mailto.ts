export const contactEmail = "info@mmc.us";

export type ContactIntent = "company" | "partner" | "investor";

const subjects: Record<ContactIntent, string> = {
  company: "Raising media capital with MMC",
  partner: "Media partnership with MMC",
  investor: "Investor inquiry for MMC",
};

export function mailto(subject?: string) {
  return subject ? `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}` : `mailto:${contactEmail}`;
}

export function contactMailto(intent?: ContactIntent) {
  return mailto(intent ? subjects[intent] : "Getting in touch with MMC");
}
