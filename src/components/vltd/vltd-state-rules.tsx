// "VLTD rules in <state>": the state's own facts (with sources) plus the national rule.
// Used on /vltd/[state] (English) and /hi/vltd/[state] (Hindi).
import { Section, SectionHead } from "@/components/landing/kit";
import { NATIONAL, getStateRules } from "@/data/vltd-state-rules";
import { stateApproval } from "@/lib/approvals";

export default function VltdStateRules({
  stateSlug,
  stateName,
  lang = "en",
  tone = "white",
}: {
  stateSlug: string;
  stateName: string;
  lang?: "en" | "hi";
  tone?: "white" | "grey";
}) {
  const rules = getStateRules(stateSlug);
  const approval = stateApproval(stateSlug);
  const hi = lang === "hi";
  const points = [...(rules?.points.map((p) => p[lang]) ?? []), ...NATIONAL[lang]];
  const sources = [...(rules?.sources ?? []), ...NATIONAL.sources];
  const title = hi ? `${stateName} में VLTD के नियम` : `VLTD rules in ${stateName}`;
  const sub =
    rules?.lead[lang] ??
    (hi
      ? `${stateName} में राष्ट्रीय VLTD नियम लागू है। फिटनेस से पहले डिवाइस Vahan पर एक्टिव होना चाहिए।`
      : `${stateName} follows the national VLTD rule. The device must be active on Vahan before fitness.`);

  return (
    <Section tone={tone} labelledBy="state-rules-title">
      <div lang={lang} className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <SectionHead id="state-rules-title" title={title} sub={sub} />
        <div>
          {approval && (
            <p className="mb-6 border-l-4 border-[#0F8A4B] bg-emerald-50 p-4 font-semibold leading-relaxed text-emerald-950">
              {approval[lang]}
            </p>
          )}
          <ul className="border-t border-[#D9DEE6]">
            {points.map((p) => (
              <li key={p} className="border-b border-[#D9DEE6] py-4 leading-relaxed text-slate-700">
                {p}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm font-semibold text-slate-500">{hi ? "स्रोत" : "Sources"}</p>
          <ul className="mt-2 space-y-1.5 text-sm">
            {sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-[#1D5BD8] underline-offset-2 hover:underline">
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
