"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { ArrowRight } from "lucide-react";
import { isValidNewsletterEmail } from "@/lib/validation";

// There is no mail service behind this form (the project has no backend
// beyond Stripe). The address is validated and kept in this browser only.
// Connect a provider such as Mailchimp or Resend inside handleSubmit.
export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!isValidNewsletterEmail(email)) {
      setError("Enter a valid email address.");
      return;
    }
    setError("");
    try {
      localStorage.setItem("bold-newsletter", email.trim());
    } catch {
      // Ignore storage errors.
    }
    toast.success("You're on the list.");
    setEmail("");
  }

  return (
    <section className="bg-paper text-ink">
      <div className="container-x grid gap-12 py-20 sm:py-28 lg:grid-cols-2 lg:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-ink/60">Newsletter</p>
          <h2 className="display mt-4 text-6xl sm:text-7xl lg:text-8xl">
            Join the
            <br />
            inner circle
          </h2>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <p className="max-w-md text-base leading-relaxed text-ink/70">
            First access to drops, restocks and members-only offers. One email a week, never more.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <div className="flex-1">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                aria-invalid={Boolean(error)}
                aria-describedby={error ? "newsletter-error" : undefined}
                className="w-full border border-ink bg-transparent px-5 py-4 text-ink placeholder:text-ink/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
              />
            </div>
            <button type="submit" className="btn-dark group">
              Subscribe
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>
          {error && (
            <p id="newsletter-error" role="alert" className="mt-3 text-sm font-semibold text-red-700">
              {error}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
