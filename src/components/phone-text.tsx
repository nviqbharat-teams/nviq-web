// Shows a phone number as read-only text: no tap-to-call, and it cannot be selected or
// copied (see .phone-text in globals.css; the root layout turns phone auto-linking off).
// The digits are real text: search engines and AI assistants read the page text, and
// digits drawn by CSS are invisible to them.
export function PhoneText({ number, className }: { number: string; className?: string }) {
  return <span className={`phone-text${className ? ` ${className}` : ""}`}>{number}</span>;
}
