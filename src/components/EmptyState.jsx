import Link from "next/link";

// Used for empty carts, empty wishlists, "no results" and API errors.
export default function EmptyState({
  icon: Icon,
  title,
  message,
  actionLabel,
  actionHref,
  onAction,
  tone = "dark",
}) {
  const light = tone === "light";
  const buttonClass = light ? "btn-dark" : "btn-accent";

  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-5 py-20 text-center">
      {Icon && (
        <span className={`mb-6 flex h-16 w-16 items-center justify-center border ${light ? "border-ink/20" : "border-line"}`}>
          <Icon className="h-7 w-7 text-accent" aria-hidden="true" />
        </span>
      )}
      <h2 className={`display text-4xl sm:text-5xl ${light ? "text-ink" : "text-white"}`}>{title}</h2>
      {message && (
        <p className={`mt-4 text-sm leading-relaxed ${light ? "text-ink/70" : "text-mute"}`}>{message}</p>
      )}
      {actionLabel && actionHref && (
        <Link href={actionHref} className={`${buttonClass} mt-8`}>
          {actionLabel}
        </Link>
      )}
      {actionLabel && !actionHref && onAction && (
        <button type="button" onClick={onAction} className={`${buttonClass} mt-8`}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}
