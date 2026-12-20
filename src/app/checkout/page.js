"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";
import { ArrowLeft, Lock, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { CHECKOUT_FIELDS, sanitizeCustomer, validateCheckoutForm } from "@/lib/validation";
import CheckoutSummary from "@/components/CheckoutSummary";
import EmptyState from "@/components/EmptyState";
import FormField from "@/components/FormField";
import LoadingSpinner from "@/components/LoadingSpinner";

const EMPTY_FORM = Object.fromEntries(CHECKOUT_FIELDS.map((f) => [f, ""]));

export default function CheckoutPage() {
  const { items, hydrated } = useCart();
  const [values, setValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  // If the buyer presses Back from Stripe, the browser may restore this page
  // from cache with the button still disabled. Reset it.
  useEffect(() => {
    const onShow = (e) => e.persisted && setSubmitting(false);
    window.addEventListener("pageshow", onShow);
    return () => window.removeEventListener("pageshow", onShow);
  }, []);

  if (!hydrated) return <LoadingSpinner label="Loading checkout" className="py-40" />;

  if (items.length === 0) {
    return (
      <EmptyState
        icon={ShoppingBag}
        title="Nothing to check out"
        message="Your cart is empty. Add a few products first."
        actionLabel="Start shopping"
        actionHref="/shop"
      />
    );
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  // Validate a single field when the user leaves it.
  function handleBlur(e) {
    const { name } = e.target;
    const message = validateCheckoutForm(values)[name];
    setErrors((prev) => ({ ...prev, [name]: message }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");

    const clean = sanitizeCustomer(values);
    const found = validateCheckoutForm(clean);
    setErrors(found);

    const firstInvalid = CHECKOUT_FIELDS.find((f) => found[f]);
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    setSubmitting(true);
    try {
      // Only ids and quantities are sent. The server looks up real prices.
      const { data } = await axios.post("/api/checkout", {
        customer: clean,
        items: items.map(({ id, quantity }) => ({ id, quantity })),
      });

      if (!data?.url) throw new Error("No checkout URL returned.");
      window.location.assign(data.url); // Stripe-hosted checkout
    } catch (error) {
      const body = error.response?.data;
      if (body?.fieldErrors) setErrors(body.fieldErrors);
      setServerError(
        body?.error || "Something went wrong starting your payment. Please try again."
      );
      setSubmitting(false);
    }
  }

  return (
    <div className="container-x py-12 sm:py-16">
      <Link
        href="/cart"
        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-mute transition-colors hover:text-accent"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to cart
      </Link>
      <h1 className="display mt-6 text-6xl sm:text-8xl">Checkout</h1>
      <p className="mt-3 text-sm text-mute">Guest checkout - no account required.</p>

      <form onSubmit={handleSubmit} noValidate className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="space-y-10 lg:col-span-7">
          <fieldset className="space-y-5">
            <legend className="display mb-5 text-3xl">Contact</legend>
            <FormField
              id="email"
              label="Email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.email}
              required
            />
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField
                id="fullName"
                label="Full name"
                autoComplete="name"
                placeholder="Alex Morgan"
                value={values.fullName}
                onChange={handleChange}
                onBlur={handleBlur}
                error={errors.fullName}
                required
              />
              <FormField
                id="phone"
                label="Phone number"
                type="tel"
                autoComplete="tel"
                placeholder="+1 555 123 4567"
                value={values.phone}
                onChange={handleChange}
                onBlur={handleBlur}
                error={errors.phone}
                required
              />
            </div>
          </fieldset>

          <fieldset className="space-y-5">
            <legend className="display mb-5 text-3xl">Shipping address</legend>
            <FormField
              id="address"
              label="Street address"
              autoComplete="street-address"
              placeholder="123 Main Street, Apt 4"
              value={values.address}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.address}
              required
            />
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField
                id="city"
                label="City"
                autoComplete="address-level2"
                placeholder="New York"
                value={values.city}
                onChange={handleChange}
                onBlur={handleBlur}
                error={errors.city}
                required
              />
              <FormField
                id="postalCode"
                label="Postal code"
                autoComplete="postal-code"
                placeholder="10001"
                value={values.postalCode}
                onChange={handleChange}
                onBlur={handleBlur}
                error={errors.postalCode}
                required
              />
            </div>
          </fieldset>
        </div>

        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <CheckoutSummary items={items}>
              {serverError && (
                <p role="alert" className="mb-4 border border-red-500/60 bg-red-500/10 p-4 text-sm text-red-300">
                  {serverError}
                </p>
              )}
              <button type="submit" disabled={submitting} className="btn-accent w-full py-5 text-base">
                <Lock className="h-4 w-4" aria-hidden="true" />
                {submitting ? "Redirecting to Stripe..." : "Pay securely"}
              </button>
              <p className="mt-4 text-center text-xs leading-relaxed text-mute">
                You&apos;ll be redirected to Stripe to enter your card details. We never see or store them.
              </p>
            </CheckoutSummary>
          </div>
        </div>
      </form>
    </div>
  );
}
