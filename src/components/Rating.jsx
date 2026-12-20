import { Star } from "lucide-react";

export default function Rating({ rate = 0, count = 0, tone = "dark", size = "sm" }) {
  const light = tone === "light";
  const iconSize = size === "lg" ? "h-5 w-5" : "h-3.5 w-3.5";
  const textSize = size === "lg" ? "text-sm" : "text-xs";
  const rounded = Math.round(rate);

  return (
    <div
      className={`flex items-center gap-1.5 ${textSize} ${light ? "text-ink/70" : "text-mute"}`}
      role="img"
      aria-label={`Rated ${rate.toFixed(1)} out of 5 from ${count} reviews`}
    >
      <span className="flex items-center gap-0.5" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((n) => (
          <Star
            key={n}
            className={`${iconSize} ${
              n <= rounded
                ? light
                  ? "fill-ink text-ink"
                  : "fill-accent text-accent"
                : light
                ? "text-ink/25"
                : "text-line"
            }`}
          />
        ))}
      </span>
      <span aria-hidden="true">
        {rate.toFixed(1)} ({count})
      </span>
    </div>
  );
}
