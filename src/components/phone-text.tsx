// Shows a phone number as read-only text: no tap-to-call, and it cannot be selected or
// copied. The digits are drawn by a CSS ::before from data-phone (see .phone-text in
// globals.css), so they are not in the DOM text that selection, copy or phone
// auto-linking would pick up. Screen readers get the number through aria-label.
export function PhoneText({ number, className }: { number: string; className?: string }) {
  return (
    <span
      role="img"
      aria-label={number}
      data-phone={number}
      className={`phone-text${className ? ` ${className}` : ""}`}
    />
  );
}
