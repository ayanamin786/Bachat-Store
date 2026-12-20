// A template re-mounts on every navigation, which gives us a light fade-in
// page transition using only CSS (no animation library needed).
export default function Template({ children }) {
  return <div className="animate-fade-up">{children}</div>;
}
