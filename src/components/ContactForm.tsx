"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID;
const TYPES = ["website", "eshop", "webapp", "mobile", "automation", "other"] as const;

export function ContactForm() {
  const t = useTranslations("contact");
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!FORMSPREE_ID) {
      setState("error");
      return;
    }
    setState("sending");
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        body: new FormData(e.currentTarget),
        headers: { Accept: "application/json" },
      });
      setState(res.ok ? "ok" : "error");
      if (res.ok) e.currentTarget.reset();
    } catch {
      setState("error");
    }
  }

  if (state === "ok") {
    return (
      <div className="flex items-center border border-ink bg-white p-8 text-lg shadow-[6px_6px_0_0_#0a0a0a]">
        <span className="mr-3 h-2 w-2 shrink-0 rounded-full bg-ember" />
        {t("success")}
      </div>
    );
  }

  const field = "mt-2 w-full border border-line bg-white px-4 py-3 text-base outline-none transition-colors focus:border-ink";
  return (
    <form onSubmit={onSubmit} className="border border-ink bg-white p-6 shadow-[6px_6px_0_0_#0a0a0a] md:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          {t("name")}
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="block text-sm font-medium">
          {t("email")}
          <input name="email" type="email" required autoComplete="email" className={field} />
        </label>
      </div>
      <label className="mt-5 block text-sm font-medium">
        {t("company")}
        <input name="company" autoComplete="organization" className={field} />
      </label>
      <fieldset className="mt-5">
        <legend className="text-sm font-medium">{t("type")}</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {TYPES.map((k) => (
            <label key={k} className="cursor-pointer">
              <input type="checkbox" name="type" value={k} className="peer sr-only" />
              <span className="inline-block border border-line px-3.5 py-2 text-sm transition-colors peer-checked:border-ink peer-checked:bg-ink peer-checked:text-paper peer-focus-visible:ring-2 peer-focus-visible:ring-ember">
                {t(`types.${k}`)}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <label className="mt-5 block text-sm font-medium">
        {t("message")}
        <textarea name="message" required rows={5} placeholder={t("messagePlaceholder")} className={field} />
      </label>
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" />
      <button
        disabled={state === "sending"}
        className="mt-6 w-full rounded-full bg-ember px-6 py-4 font-medium text-white transition-colors hover:bg-ink disabled:opacity-60 sm:w-auto"
      >
        {state === "sending" ? t("sending") : t("send")} →
      </button>
      {state === "error" && (
        <p className="mt-4 text-sm text-ember" role="alert">{FORMSPREE_ID ? t("error") : t("notConfigured")}</p>
      )}
    </form>
  );
}
