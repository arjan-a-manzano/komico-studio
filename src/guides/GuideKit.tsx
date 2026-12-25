import { useState, type ReactNode } from "react";
import { Link } from "react-router";
import {
  CheckCircleIcon,
  CopyIcon,
  CheckIcon,
  FilePdfIcon,
  XCircleIcon,
} from "@phosphor-icons/react";

import { cn } from "@/lib/utils";

/* Shared building blocks for the free guides (lead magnets). */

export function GuideHero({
  eyebrow,
  title,
  subtitle,
  color,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  color: string;
}) {
  return (
    <header
      className={cn(
        "border-komico-black flex justify-center border-b-12 px-6 pt-36 pb-16 print:pt-8",
        color,
      )}
    >
      <div className="w-full max-w-3xl text-center">
        <span className="font-header bg-komico-white border-komico-black inline-block rounded-full border-4 px-5 pt-1 text-lg">
          {eyebrow}
        </span>
        <h1 className="font-header text-komico-white komico-text-shadow-komico-black mt-6 text-5xl leading-tight md:text-6xl">
          {title}
        </h1>
        <p className="text-komico-black mx-auto mt-6 max-w-2xl text-xl font-semibold">
          {subtitle}
        </p>
        <button
          type="button"
          onClick={() => window.print()}
          className="font-header bg-komico-black text-komico-white border-komico-black hover:bg-komico-white hover:text-komico-black mt-8 inline-flex items-center gap-2 rounded-full border-4 px-6 py-2 text-lg transition hover:scale-105 print:hidden"
        >
          <FilePdfIcon weight="bold" size={22} />
          <span className="translate-y-0.5">Save as PDF</span>
        </button>
      </div>
    </header>
  );
}

export function GuideSection({
  number,
  title,
  children,
}: {
  number?: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="border-komico-black bg-komico-white-bright mt-10 rounded-2xl border-8 p-6 shadow-[8px_8px_0_var(--color-komico-black)] break-inside-avoid-page md:p-10">
      <h2 className="font-header flex items-start gap-4 text-3xl md:text-4xl">
        {number && (
          <span className="bg-komico-yellow border-komico-black flex size-14 shrink-0 items-center justify-center rounded-full border-4 pt-1 text-2xl">
            {number}
          </span>
        )}
        <span className="pt-2">{title}</span>
      </h2>
      <div className="mt-6 space-y-4 text-lg leading-relaxed [&_strong]:font-bold">
        {children}
      </div>
    </section>
  );
}

export function Checklist({ items }: { items: ReactNode[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3">
          <CheckCircleIcon
            weight="fill"
            size={28}
            className="text-komico-blue shrink-0"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function DoDont({ rows }: { rows: { dont: string; doThis: string }[] }) {
  return (
    <div className="grid gap-3">
      {rows.map((row) => (
        <div key={row.doThis} className="grid gap-3 md:grid-cols-2">
          <div className="border-komico-black flex items-start gap-3 rounded-xl border-4 bg-white p-4">
            <XCircleIcon weight="fill" size={26} className="text-komico-pink shrink-0" />
            <span>{row.dont}</span>
          </div>
          <div className="border-komico-black bg-komico-yellow flex items-start gap-3 rounded-xl border-4 p-4">
            <CheckCircleIcon weight="fill" size={26} className="text-komico-black shrink-0" />
            <span>{row.doThis}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

/* A fill-in-the-blanks template with a copy button. */
export function Template({ label, text }: { label: string; text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="border-komico-black overflow-hidden rounded-xl border-4 break-inside-avoid">
      <div className="bg-komico-black text-komico-white flex items-center justify-between gap-4 px-4 py-2">
        <span className="font-header pt-1">{label}</span>
        <button
          type="button"
          onClick={() => {
            void navigator.clipboard.writeText(text);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          }}
          className="hover:text-komico-yellow flex items-center gap-1 text-sm font-semibold print:hidden"
        >
          {copied ? <CheckIcon weight="bold" /> : <CopyIcon weight="bold" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="bg-white p-4 font-sans text-base whitespace-pre-wrap">{text}</pre>
    </div>
  );
}

export function Callout({ children }: { children: ReactNode }) {
  return (
    <div className="border-komico-black bg-komico-pink text-komico-white rounded-xl border-4 p-5 font-semibold">
      {children}
    </div>
  );
}

export function GuideCTA({ title, text, button }: { title: string; text: string; button: string }) {
  return (
    <section className="border-komico-black bg-komico-purple mt-12 rounded-2xl border-8 bg-[url(/assets/Textures/Texture_Content_Purple.webp)] bg-size-[100%_auto] bg-top p-8 text-center shadow-[8px_8px_0_var(--color-komico-yellow)] md:p-12">
      <h2 className="font-header text-komico-yellow komico-text-shadow-komico-black text-4xl">
        {title}
      </h2>
      <p className="text-komico-white mx-auto mt-4 max-w-2xl text-lg">{text}</p>
      <Link
        to="/#book"
        className="font-header bg-komico-yellow border-komico-black mt-8 inline-block rounded-full border-4 px-8 py-3 text-lg transition hover:scale-105 print:hidden"
      >
        {button}
      </Link>
      <p className="text-komico-white mt-4 hidden print:block">
        Book a free call: cal.com/komicostudio/30min
      </p>
    </section>
  );
}
