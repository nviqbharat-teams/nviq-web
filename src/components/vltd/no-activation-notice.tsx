/** Shown in place of a VLTD order form for states in NO_ACTIVATION (src/lib/approvals.ts). */
export function NoActivationNotice({ stateName }: { stateName: string }) {
  return (
    <div className="border-l-4 border-amber-500 bg-amber-50 p-5 leading-relaxed text-amber-950">
      <p className="font-bold">We cannot activate VLTD devices in {stateName} at present.</p>
      <p className="mt-1">
        Please buy from a dealer whose device is activated for {stateName} vehicles, and ask for that in writing before you pay. Your District Transport Office can tell you who is allowed.
      </p>
    </div>
  );
}
