"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

/** "RJ14 GB 1234" or "rj 14" -> "rj-14"; /rto-code/rj-14 then redirects to its row in the state table. */
export function plateToSlug(value: string, states: string[]): string | null {
  const m = value.toUpperCase().replace(/[^A-Z0-9]/g, "").match(/^([A-Z]{2})(\d{1,2})/);
  if (!m || !states.includes(m[1]) || Number(m[2]) === 0) return null;
  return `${m[1].toLowerCase()}-${m[2].padStart(2, "0")}`;
}

export default function RtoCodeLookup({ states }: { states: string[] }) {
  const router = useRouter();
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  return (
    <form
      className="max-w-xl"
      onSubmit={(e) => {
        e.preventDefault();
        const slug = plateToSlug(value, states);
        if (!slug) {
          setError("Type the first four characters of the plate, for example RJ14 or MP 15.");
          return;
        }
        setError("");
        router.push(`/rto-code/${slug}`);
      }}
    >
      <label htmlFor="plate" className="block font-semibold">
        Number plate or RTO code
      </label>
      <div className="mt-2 flex gap-2">
        <input
          id="plate"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="MP 15"
          autoComplete="off"
          autoCapitalize="characters"
          maxLength={16}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "plate-error" : undefined}
          className="h-14 min-w-0 flex-1 border border-[#9AA5B5] bg-white px-4 text-lg uppercase placeholder:normal-case focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1D5BD8]"
        />
        <button type="submit" className="h-14 shrink-0 bg-[#1D5BD8] px-6 font-bold text-white hover:bg-[#164BB5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D5BD8]">
          Find district
        </button>
      </div>
      {error && (
        <p id="plate-error" role="alert" className="mt-2 text-sm font-semibold text-red-700">
          {error}
        </p>
      )}
    </form>
  );
}
