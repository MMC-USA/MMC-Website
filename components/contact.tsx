"use client";

import { createContext, useContext, useEffect, useState } from "react";

export type ContactIntent = "company" | "partner" | "investor";

const intents: { id: ContactIntent; label: string; hint: string }[] = [
  { id: "company", label: "Company", hint: "Raising media capital" },
  { id: "partner", label: "Media partner", hint: "Contributing inventory" },
  { id: "investor", label: "Investor", hint: "Accredited investors" },
];

type ContactContextValue = {
  open: boolean;
  intent: ContactIntent;
  setOpen: (open: boolean) => void;
  openContact: (intent?: ContactIntent) => void;
};

const ContactContext = createContext<ContactContextValue>({
  open: false,
  intent: "company",
  setOpen: () => {},
  openContact: () => {},
});

export function useContact() {
  return useContext(ContactContext);
}

export function ContactProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [intent, setIntent] = useState<ContactIntent>("company");

  const openContact = (next: ContactIntent = "company") => {
    setIntent(next);
    setOpen(true);
  };

  return <ContactContext.Provider value={{ open, intent, setOpen, openContact }}>{children}</ContactContext.Provider>;
}

const inputClass =
  "w-full border-0 border-b border-plum/20 bg-transparent px-0 py-3 text-base text-ink outline-none transition-colors placeholder:text-ink/35 focus:border-plum focus:ring-0";

function Field({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="eyebrow block text-plum/55">{label}</span>
      <input {...props} className={inputClass} />
    </label>
  );
}

export function ContactForm({ initialIntent = "company" }: { initialIntent?: ContactIntent }) {
  const [intent, setIntent] = useState<ContactIntent>(initialIntent);

  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("intent");
    setIntent(fromUrl === "partner" || fromUrl === "investor" || fromUrl === "company" ? fromUrl : initialIntent);
  }, [initialIntent]);

  return (
    <form
      className="space-y-8"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const label = intents.find((item) => item.id === intent)?.label ?? "Company";
        const body = [
          `I am writing as a ${label.toLowerCase()}.`,
          `Name: ${data.get("name") ?? ""}`,
          `Email: ${data.get("email") ?? ""}`,
          `Organization: ${data.get("organization") ?? ""}`,
          "",
          String(data.get("message") ?? ""),
        ].join("\n");
        window.location.href = `mailto:info@mmc.us?subject=${encodeURIComponent(`MMC — ${label}`)}&body=${encodeURIComponent(body)}`;
      }}
    >
      <fieldset>
        <legend className="eyebrow mb-4 text-plum/55">I am a</legend>
        <div className="grid gap-2 sm:grid-cols-3">
          {intents.map((item) => (
            <label key={item.id} className="cursor-pointer">
              <input
                type="radio"
                name="intent"
                value={item.id}
                checked={intent === item.id}
                onChange={() => setIntent(item.id)}
                className="peer sr-only"
              />
              <span className="block border border-plum/15 px-4 py-3 transition-colors peer-checked:border-plum peer-checked:bg-plum peer-checked:text-cream peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-gold">
                <span className="block text-[15px] font-medium">{item.label}</span>
                <span className="block text-xs opacity-60">{item.hint}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-8 sm:grid-cols-2">
        <Field label="Name" name="name" autoComplete="name" placeholder="Full name" required />
        <Field label="Email" name="email" type="email" autoComplete="email" placeholder="name@company.com" required />
      </div>
      <Field label="Organization" name="organization" autoComplete="organization" placeholder="Company or fund" required />
      <label className="block">
        <span className="eyebrow block text-plum/55">Message</span>
        <textarea name="message" rows={4} required placeholder="What are you building, and what do you need?" className={`${inputClass} resize-none`} />
      </label>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-ink/50">
          Opens an email to info@mmc.us.
          {intent === "investor" ? " For accredited investors only." : ""}
        </p>
        <button type="submit" className="btn btn-plum">
          Send message
        </button>
      </div>
    </form>
  );
}

export function ContactDialog() {
  const { open, setOpen, intent } = useContact();

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, setOpen]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center bg-plum-950/70 backdrop-blur-sm sm:items-center sm:p-6" onClick={() => setOpen(false)}>
      <div
        className="max-h-[92vh] w-full max-w-2xl overflow-auto bg-cream p-8 sm:p-12"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-title"
      >
        <div className="mb-10 flex items-start justify-between gap-6">
          <div>
            <p className="eyebrow text-plum/55">Contact</p>
            <h2 id="contact-title" className="display-3 mt-3 text-plum">
              Let’s work together.
            </h2>
          </div>
          <button
            type="button"
            className="flex h-10 w-10 shrink-0 items-center justify-center border border-plum/15 text-xl text-plum hover:border-plum"
            onClick={() => setOpen(false)}
            aria-label="Close"
          >
            ×
          </button>
        </div>
        <ContactForm key={intent} initialIntent={intent} />
      </div>
    </div>
  );
}

export function Newsletter() {
  return (
    <section className="border-t border-plum/10 bg-cream">
      <div className="shell flex flex-col gap-6 py-16 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="eyebrow text-plum/55">Stay updated</p>
          <h2 className="display-3 mt-3">Insights from the firm, by email.</h2>
        </div>
        <a className="btn btn-plum self-start md:self-auto" href="mailto:info@mmc.us?subject=Add%20me%20to%20the%20MMC%20list">
          Join the list
        </a>
      </div>
    </section>
  );
}
