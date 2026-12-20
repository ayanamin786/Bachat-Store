// Checkout validation used on BOTH the client (instant feedback) and the
// server (the real gatekeeper). It is plain JavaScript with no browser APIs.

export const CHECKOUT_FIELDS = [
  "email",
  "fullName",
  "phone",
  "address",
  "city",
  "postalCode",
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^\+?[\d\s().-]+$/;
const POSTAL_PATTERN = /^[A-Za-z0-9][A-Za-z0-9\s-]{2,9}$/;

// Trim every field and make sure it is a string.
export function sanitizeCustomer(values = {}) {
  const clean = {};
  for (const field of CHECKOUT_FIELDS) {
    const value = values[field];
    clean[field] = typeof value === "string" ? value.trim() : "";
  }
  return clean;
}

// Returns an object of { field: "message" }. Empty object means valid.
export function validateCheckoutForm(values) {
  const v = sanitizeCustomer(values);
  const errors = {};

  if (!v.email) errors.email = "Email is required.";
  else if (v.email.length > 254 || !EMAIL_PATTERN.test(v.email))
    errors.email = "Enter a valid email address.";

  if (!v.fullName) errors.fullName = "Full name is required.";
  else if (v.fullName.length < 2) errors.fullName = "Enter your full name.";
  else if (v.fullName.length > 100) errors.fullName = "Name is too long.";

  const phoneDigits = v.phone.replace(/\D/g, "");
  if (!v.phone) errors.phone = "Phone number is required.";
  else if (
    !PHONE_PATTERN.test(v.phone) ||
    phoneDigits.length < 7 ||
    phoneDigits.length > 15
  )
    errors.phone = "Enter a valid phone number (7-15 digits).";

  if (!v.address) errors.address = "Shipping address is required.";
  else if (v.address.length < 5) errors.address = "Enter your full street address.";
  else if (v.address.length > 200) errors.address = "Address is too long.";

  if (!v.city) errors.city = "City is required.";
  else if (v.city.length < 2) errors.city = "Enter a valid city.";
  else if (v.city.length > 100) errors.city = "City name is too long.";

  if (!v.postalCode) errors.postalCode = "Postal code is required.";
  else if (!POSTAL_PATTERN.test(v.postalCode))
    errors.postalCode = "Enter a valid postal code.";

  return errors;
}

export function isValidNewsletterEmail(email) {
  return typeof email === "string" && EMAIL_PATTERN.test(email.trim());
}
