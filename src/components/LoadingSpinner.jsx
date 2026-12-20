export default function LoadingSpinner({ label = "Loading", className = "py-32" }) {
  return (
    <div role="status" className={`flex flex-col items-center justify-center gap-4 ${className}`}>
      <span className="h-10 w-10 animate-spin rounded-full border-2 border-line border-t-accent" />
      <span className="text-xs font-bold uppercase tracking-[0.25em] text-mute">{label}</span>
    </div>
  );
}
