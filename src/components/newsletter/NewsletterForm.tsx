"use client";

import { useState } from "react";
import { type Locale } from "@/i18n/config";
import { t } from "@/i18n/dictionaries";

export function NewsletterForm({
  locale,
  variant = "block",
}: {
  locale: Locale;
  variant?: "block" | "inline";
}) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("loading");
    setError("");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, locale }),
      });
      if (!res.ok) {
        const json = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(json.error ?? "request failed");
      }
      setState("success");
      setEmail("");
    } catch (err) {
      setState("error");
      setError(err instanceof Error ? err.message : "unknown");
    }
  }

  if (state === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl bg-sage/15 p-6 text-center text-cocoa"
      >
        <p className="font-display text-lg font-bold">
          {locale === "he" ? "מעולה! 🎉 בדקו את המייל שלכם." : "Done! 🎉 Check your inbox."}
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className={
        variant === "block"
          ? "rounded-3xl bg-cocoa p-6 text-cream md:p-10"
          : "rounded-2xl bg-cream p-5 ring-1 ring-cocoa/10"
      }
    >
      <h2 className={variant === "block" ? "font-display text-2xl font-bold md:text-3xl" : "font-display text-xl font-bold text-cocoa"}>
        {t(locale, "newsletter.headline")}
      </h2>
      <p className={variant === "block" ? "mt-2 opacity-80" : "mt-1 text-sm text-cocoa-soft"}>
        {t(locale, "newsletter.sub")}
      </p>
      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <label htmlFor={`nl-email-${variant}`} className="sr-only">
          {t(locale, "newsletter.email")}
        </label>
        <input
          id={`nl-email-${variant}`}
          type="email"
          name="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={state === "error"}
          aria-describedby={state === "error" ? `nl-err-${variant}` : undefined}
          placeholder={t(locale, "newsletter.email")}
          className="min-h-[48px] w-full rounded-full border-0 px-5 text-base text-ink ring-2 ring-transparent placeholder:text-cocoa/50 focus:ring-caramel"
        />
        <button
          type="submit"
          disabled={state === "loading"}
          className="btn-accent whitespace-nowrap"
        >
          {state === "loading" ? t(locale, "common.loading") : t(locale, "newsletter.cta")}
        </button>
      </div>
      <p className={variant === "block" ? "mt-3 text-xs opacity-70" : "mt-2 text-xs text-cocoa/60"}>
        {t(locale, "newsletter.consent")}
      </p>
      {state === "error" ? (
        <p
          id={`nl-err-${variant}`}
          role="alert"
          className="mt-2 flex items-center gap-2 text-sm text-red-300"
        >
          <span aria-hidden="true">⚠️</span>
          {locale === "he" ? "משהו השתבש. נסו שוב." : "Something went wrong. Try again."}
          {error ? <span className="opacity-60">({error})</span> : null}
        </p>
      ) : null}
    </form>
  );
}
