// Labelled input with an accessible error message.
export default function FormField({
  id,
  label,
  error,
  className = "",
  ...inputProps
}) {
  const errorId = `${id}-error`;

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-xs font-bold uppercase tracking-[0.2em] text-mute">
        {label}
      </label>
      <input
        id={id}
        name={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`w-full border bg-panel px-4 py-3.5 text-white placeholder:text-mute/60 transition-colors focus:outline-none focus-visible:border-accent focus-visible:ring-1 focus-visible:ring-accent ${
          error ? "border-red-500" : "border-line"
        }`}
        {...inputProps}
      />
      {error && (
        <p id={errorId} role="alert" className="mt-2 text-sm text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}
