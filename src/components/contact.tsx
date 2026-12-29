"use client";

import { useRef, useState, type FormEvent } from "react";
import { siteConfig } from "@/content/site-config";
import { allLinks, linkFor } from "@/content/social-links";
import { updateField } from "@/lib/field";
import { limits, validateContact, type ContactErrors, type ContactFields } from "@/lib/contact";
import { Kinetic } from "./kinetic";

type Status = { kind: "idle" | "sending" | "sent" } | { kind: "error"; text: string };

const inputs: { name: keyof ContactFields; label: string; type?: string; autoComplete?: string; half?: boolean }[] = [
  { name: "name", label: "Name", autoComplete: "name", half: true },
  { name: "email", label: "Email", type: "email", autoComplete: "email", half: true },
  { name: "subject", label: "Subject" },
  { name: "message", label: "Message" },
];

export function Contact() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<ContactErrors>({});
  const formRef = useRef<HTMLFormElement>(null);
  const linkedIn = linkFor("LinkedIn");

  const reject = (found: ContactErrors) => {
    setErrors(found);
    setStatus({ kind: "idle" });
    const first = inputs.find((input) => found[input.name]);
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first.name}"]`)?.focus();
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status.kind === "sending") return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const { errors: found } = validateContact(data);
    if (Object.keys(found).length > 0) return reject(found);

    setErrors({});
    setStatus({ kind: "sending" });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = (await response.json().catch(() => ({}))) as {
        sent?: boolean;
        error?: string;
        errors?: ContactErrors;
      };
      if (response.ok && result.sent) {
        form.reset();
        updateField({ text: "", sentAt: performance.now() });
        setStatus({ kind: "sent" });
      } else if (result.errors) {
        reject(result.errors);
      } else {
        setStatus({ kind: "error", text: result.error ?? "The message could not be sent." });
      }
    } catch {
      setStatus({ kind: "error", text: "The message could not be sent. Check your connection and try again." });
    }
  };

  return (
    <section id="contact" className="border-t border-line py-24 lg:py-36">
      <div className="shell grid gap-x-10 gap-y-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Kinetic className="display text-[clamp(2.4rem,4.6vw,4.5rem)]">Have a question worth measuring?</Kinetic>
          <p className="mt-6 max-w-[42ch] text-lg text-muted">
            Or a song that needs another voice. Write to me about work, a project or a collaboration.
          </p>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
            {siteConfig.email && (
              <li>
                <a className="link" href={`mailto:${siteConfig.email}`}>
                  {siteConfig.email}
                </a>
              </li>
            )}
            {allLinks.map((link) => (
              <li key={link.platform}>
                <a className="link" href={link.url} target="_blank" rel="noreferrer">
                  {link.platform}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form ref={formRef} onSubmit={submit} noValidate className="grid gap-x-6 gap-y-6 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
          {inputs.map(({ name, label, type, autoComplete, half }) => {
            const shared = {
              id: `contact-${name}`,
              name,
              required: true,
              maxLength: limits[name],
              "aria-invalid": errors[name] ? true : undefined,
              "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
              className:
                "w-full rounded-[3px] border border-[#5f636d] bg-surface px-4 py-3 text-paper transition-colors hover:border-muted focus:border-lime focus:outline-2 focus:outline-offset-0 focus:outline-lime aria-[invalid]:border-[#ff8a75]",
            } as const;
            return (
              <div key={name} className={half ? "" : "sm:col-span-2"}>
                <label htmlFor={shared.id} className="mb-2 block">
                  {label}
                </label>
                {name === "message" ? (
                  <>
                    <textarea rows={6} {...shared} onChange={(event) => updateField({ text: event.target.value })} />
                    <div data-stage="message" className="mt-5 h-16" />
                    <p className="text-sm text-muted">Every letter you type becomes one of the bars.</p>
                  </>
                ) : (
                  <input type={type ?? "text"} autoComplete={autoComplete} {...shared} />
                )}
                {errors[name] && (
                  <p id={`contact-${name}-error`} className="mt-2 text-[#ff8a75]">
                    {errors[name]}
                  </p>
                )}
              </div>
            );
          })}
          <div className="hidden" aria-hidden="true">
            <label>
              Leave this empty
              <input name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4 sm:col-span-2">
            <button
              type="submit"
              aria-disabled={status.kind === "sending"}
              className="btn bg-lime text-ink hover:bg-paper aria-disabled:opacity-60"
            >
              {status.kind === "sending" ? "Sending message" : "Send message"}
            </button>
            <p role="status" className="max-w-[40ch]">
              {status.kind === "sent" && <span className="text-lime">Message sent. I&apos;ll reply by email.</span>}
              {status.kind === "error" && (
                <span className="text-[#ff8a75]">
                  {status.text}{" "}
                  {linkedIn && (
                    <a href={linkedIn} target="_blank" rel="noreferrer" className="link text-paper">
                      Message me on LinkedIn
                    </a>
                  )}
                </span>
              )}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
