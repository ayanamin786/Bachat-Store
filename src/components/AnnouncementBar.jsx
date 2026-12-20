const MESSAGES = [
  "Free shipping on orders over $100",
  "Guest checkout - no account needed",
  "Secure payments by Stripe",
  "Winter 2026 collection is live",
];

function Group({ hidden = false }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {MESSAGES.map((message) => (
        <span key={message} className="flex items-center">
          <span className="px-8">{message}</span>
          <span className="text-xs">&#9679;</span>
        </span>
      ))}
    </div>
  );
}

export default function AnnouncementBar() {
  return (
    <div
      className="overflow-hidden bg-accent py-2.5 text-xs font-bold uppercase tracking-[0.2em] text-ink"
      role="region"
      aria-label="Store announcements"
    >
      <div className="flex w-max animate-marquee whitespace-nowrap">
        <Group />
        <Group hidden />
      </div>
    </div>
  );
}
