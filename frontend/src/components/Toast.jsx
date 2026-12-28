export default function Toast({ message }) {
  if (!message) return null;

  return (
    <div
      id="toast"
      role="status"
      aria-live="polite"
      className="fixed bottom-16 right-4 z-50 bg-gov-brown text-white text-xs font-semibold px-4 py-2.5 rounded-lg shadow-xl border border-gov-yellow"
    >
      {message}
    </div>
  );
}