"use client";

// RTO work inquiry for vehicle owners. Inquiry only: no WhatsApp or call buttons.
// Steps, ordered for completion:
//   1. The work, then state -> city (labelled with its RTO codes) -> RTO office if several.
//      Nothing is sent yet.
//   2. Name + mobile. Submitting saves the lead right away, so nobody is lost to a long form.
//   3. Optional: vehicle number, government ID type and document photos. Offered only
//      after the lead is saved, framed as "get it done faster", with a clear Skip.
//      Asking for ID up front scares people off; asking after they have committed
//      ("foot in the door") gets far more uploads.
import React, { useRef, useState } from "react";
import { ArrowRight, CheckCircle2, FileUp, Loader2, Lock, ShieldCheck, X } from "lucide-react";
import { submitInquiry, uploadInquiryDocuments } from "@/lib/api";
import { Select } from "@/components/ui/select";
import RtoLocationFields, { describeLocation, useRtoPicker, type RtoLocation } from "@/components/rto/rto-location-fields";

export type ServiceOption = {
  slug: string;
  label: string;
  hint?: string;
  group?: "vehicle" | "licence" | "commercial" | "other";
  vltd?: boolean;
};

const MAX_FILES = 5;
const MAX_MB = 5;
// Same list the backend accepts (nviqbackend inquiryDocuments.ts)
const ACCEPT = ["image/jpeg", "image/png", "image/webp", "image/heic", "image/heif", "application/pdf"];

const ID_TYPES = {
  en: [
    { value: "aadhaar", label: "Aadhaar card" },
    { value: "pan", label: "PAN card" },
    { value: "driving_licence", label: "Driving licence" },
    { value: "voter_id", label: "Voter ID" },
    { value: "passport", label: "Passport" },
  ],
  hi: [
    { value: "aadhaar", label: "आधार कार्ड" },
    { value: "pan", label: "पैन कार्ड" },
    { value: "driving_licence", label: "ड्राइविंग लाइसेंस" },
    { value: "voter_id", label: "वोटर आईडी" },
    { value: "passport", label: "पासपोर्ट" },
  ],
} as const;

const T = {
  en: {
    heading: "Tell us your RTO work",
    sub: "Takes 20 seconds. You get the exact cost and pending documents before any work starts.",
    which: "Which work do you need? *",
    whichPh: "Choose the work",
    errState: "Choose your state.",
    errCity: "Choose your city or district.",
    other: "Something else",
    otherPh: "e.g. duplicate RC, address change",
    name: "Your name *",
    namePh: "e.g. Rajesh Sharma",
    phone: "Mobile number *",
    phonePh: "10-digit mobile",
    next: "Next: your name and mobile",
    back: "Back",
    stepOf: (n: number) => `Step ${n} of 2`,
    submit: "Send inquiry",
    sending: "Sending…",
    trust: "Free to ask · Exact cost before work · No spam",
    errWork: "Pick the work you need.",
    errName: "Please enter your name.",
    errPhone: "Please enter a valid 10-digit mobile number.",
    errSend: "Could not send. Please check your internet and try again.",
    savedTitle: (n: string) => `Inquiry received, ${n}`,
    savedText: (p: string) => `Our RTO desk will contact you on +91 ${p} with the cost and pending documents.`,
    fasterTitle: "Want it done faster? (optional)",
    fasterText: "Add your vehicle number and documents now and we can check Vahan before we contact you. Skip if you prefer to share them later.",
    vno: "Vehicle number",
    vnoPh: "e.g. RJ14 AB 1234",
    idType: "Your ID proof",
    idPick: "Choose one",
    files: "Upload ID proof, RC or other papers",
    filesHint: `Photo or PDF, up to ${MAX_FILES} files, ${MAX_MB} MB each`,
    choose: "Choose files",
    remove: "Remove",
    privacy: "Used only for your RTO work. Never shared or sold.",
    upload: "Send documents",
    uploading: "Uploading…",
    skip: "Skip, I'll share later",
    errFiles: (n: string) => `${n} is over ${MAX_MB} MB or not a photo/PDF.`,
    errNothing: "Add a vehicle number, ID type or at least one file, or tap Skip.",
    doneTitle: "All set",
    doneDocs: "Documents received. We check Vahan and contact you with the exact cost.",
    doneSkip: "We will ask for documents when we contact you.",
    doneLater: "We could not upload the files right now. No problem: we will collect them when we contact you.",
  },
  hi: {
    heading: "अपना RTO काम बताएं",
    sub: "20 सेकंड लगेंगे। काम शुरू होने से पहले सही खर्च और बाकी कागज़ों की लिस्ट मिलेगी।",
    which: "कौन सा काम करवाना है? *",
    whichPh: "काम चुनें",
    errState: "अपना राज्य चुनें।",
    errCity: "अपना शहर या ज़िला चुनें।",
    other: "कुछ और",
    otherPh: "जैसे डुप्लीकेट RC, पता बदलना",
    name: "आपका नाम *",
    namePh: "जैसे राजेश शर्मा",
    phone: "मोबाइल नंबर *",
    phonePh: "10 अंकों का मोबाइल नंबर",
    next: "आगे: नाम और मोबाइल",
    back: "पीछे",
    stepOf: (n: number) => `कदम ${n} / 2`,
    submit: "पूछताछ भेजें",
    sending: "भेज रहे हैं…",
    trust: "पूछना फ्री · काम से पहले सही खर्च · कोई स्पैम नहीं",
    errWork: "कौन सा काम चाहिए, वह चुनें।",
    errName: "कृपया अपना नाम लिखें।",
    errPhone: "कृपया सही 10 अंकों का मोबाइल नंबर डालें।",
    errSend: "भेज नहीं पाए। इंटरनेट चेक करके फिर कोशिश करें।",
    savedTitle: (n: string) => `${n} जी, आपकी पूछताछ मिल गई`,
    savedText: (p: string) => `हमारी RTO डेस्क +91 ${p} पर खर्च और बाकी कागज़ों की जानकारी देगी।`,
    fasterTitle: "काम जल्दी चाहिए? (वैकल्पिक)",
    fasterText: "गाड़ी नंबर और कागज़ अभी जोड़ दें तो हम पहले ही Vahan चेक कर लेंगे। बाद में देना हो तो Skip करें।",
    vno: "गाड़ी नंबर",
    vnoPh: "जैसे RJ14 AB 1234",
    idType: "आपका पहचान पत्र",
    idPick: "एक चुनें",
    files: "पहचान पत्र, RC या दूसरे कागज़ अपलोड करें",
    filesHint: `फोटो या PDF, ज़्यादा से ज़्यादा ${MAX_FILES} फाइल, हर फाइल ${MAX_MB} MB तक`,
    choose: "फाइल चुनें",
    remove: "हटाएं",
    privacy: "सिर्फ आपके RTO काम के लिए। किसी से शेयर नहीं होगा।",
    upload: "कागज़ भेजें",
    uploading: "अपलोड हो रहा है…",
    skip: "Skip करें, बाद में देंगे",
    errFiles: (n: string) => `${n} ${MAX_MB} MB से बड़ी है या फोटो/PDF नहीं है।`,
    errNothing: "गाड़ी नंबर, पहचान पत्र या कम से कम एक फाइल जोड़ें, या Skip करें।",
    doneTitle: "हो गया",
    doneDocs: "कागज़ मिल गए। हम Vahan चेक करके सही खर्च बताएंगे।",
    doneSkip: "संपर्क करते समय हम कागज़ मांग लेंगे।",
    doneLater: "अभी फाइल अपलोड नहीं हो पाई। कोई बात नहीं: संपर्क करते समय हम कागज़ ले लेंगे।",
  },
};

export default function RtoServiceInquiryForm({
  services,
  defaultService,
  defaultStateSlug = "",
  defaultCitySlug = "",
  source,
  heading,
  subheading,
  lang = "en",
}: {
  services: ServiceOption[];
  /** Preselected service slug on a service page */
  defaultService?: string;
  /** Pre-picks the state dropdown on state pages, e.g. "rajasthan" */
  defaultStateSlug?: string;
  /** Pre-picks the city on city pages (with the state) */
  defaultCitySlug?: string;
  /** Stored as sourceElement on the inquiry */
  source: string;
  heading?: string;
  subheading?: string;
  lang?: "en" | "hi";
}) {
  const L = T[lang];
  const options: ServiceOption[] = [...services, { slug: "other", label: L.other, group: "other" }];
  const [step, setStep] = useState<"work" | "contact" | "docs" | "done">("work");
  const picker = useRtoPicker();
  const [loc, setLoc] = useState<RtoLocation>({ stateSlug: defaultStateSlug, citySlug: defaultCitySlug, rtoCode: "" });
  const [service, setService] = useState(defaultService ?? "");
  const [otherText, setOtherText] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [inquiryId, setInquiryId] = useState<string | undefined>();
  const [vehicleNo, setVehicleNo] = useState("");
  const [idType, setIdType] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [doneMsg, setDoneMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const fileInput = useRef<HTMLInputElement>(null);

  const chosen = options.find((o) => o.slug === service);
  const where = describeLocation(picker, loc);
  const pick = "h-12 rounded-none border-slate-300 px-3 text-base";
  const digits = phone.replace(/\D/g, "").slice(-10);
  const firstName = name.trim().split(" ")[0];

  const field =
    "mt-1.5 h-12 w-full border border-slate-300 bg-white px-3 text-base text-[#18202E] placeholder-slate-400 focus:border-[#1D5BD8] focus:outline-none focus:ring-2 focus:ring-[#1D5BD8]/30";
  const primaryBtn =
    "flex min-h-13 w-full items-center justify-center gap-2 bg-[var(--k-submit)] px-5 py-3 text-base font-bold text-[var(--k-submit-ink)] hover:bg-[var(--k-submit-hover)] focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#1D5BD8] disabled:opacity-60";

  const onWork = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chosen) return setError(L.errWork);
    if (!loc.stateSlug) return setError(L.errState);
    if (!loc.citySlug) return setError(L.errCity);
    setError("");
    setStep("contact");
  };

  const onAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chosen) return setError(L.errWork);
    if (!name.trim()) return setError(L.errName);
    if (digits.length !== 10) return setError(L.errPhone);
    setError("");
    setLoading(true);
    const work = chosen.slug === "other" ? `Other: ${otherText.trim() || "not specified"}` : chosen.label;
    const res = await submitInquiry({
      inquiryType: "product_inquiry",
      fullName: name.trim(),
      email: "",
      phoneNumber: digits,
      businessName: "N/A",
      numberOfVehicles: 1,
      message: [
        `RTO work: ${work}`,
        `Place: ${[where.city, where.state].filter(Boolean).join(", ")} (${loc.rtoCode ? `RTO ${loc.rtoCode}` : `RTO not picked; city RTOs ${where.codes.join(", ")}`})`,
        lang === "hi" && "Hindi page",
      ]
        .filter(Boolean)
        .join(" | "),
      productOfInterest: chosen.vltd ? "ais_140_vltd" : "general",
      sourceElement: `${source}_${chosen.slug}`,
      rtoWork: {
        slug: chosen.slug,
        label: chosen.slug === "other" ? otherText.trim() || chosen.label : chosen.label,
        group: chosen.group ?? "other",
      },
      ...(loc.rtoCode ? { rtoCode: loc.rtoCode } : {}),
    });
    setLoading(false);
    if (!res.success) return setError(res.message || L.errSend);
    setInquiryId(res.inquiryId);
    setStep("docs");
  };

  const onPickFiles = (list: FileList | null) => {
    if (!list) return;
    setError("");
    const ok: File[] = [];
    for (const f of Array.from(list)) {
      const typeOk = ACCEPT.includes(f.type);
      if (!typeOk || f.size > MAX_MB * 1024 * 1024) {
        setError(L.errFiles(f.name));
        continue;
      }
      ok.push(f);
    }
    setFiles((prev) => [...prev, ...ok].slice(0, MAX_FILES));
    if (fileInput.current) fileInput.current.value = "";
  };

  const onDocs = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!vehicleNo.trim() && !idType && files.length === 0) return setError(L.errNothing);
    setError("");
    setLoading(true);
    const res = inquiryId
      ? await uploadInquiryDocuments(inquiryId, { idType: idType || undefined, vehicleNumber: vehicleNo.trim() || undefined, files })
      : { success: false, message: "" };
    setLoading(false);
    setDoneMsg(res.success ? L.doneDocs : L.doneLater);
    setStep("done");
  };

  const onSkip = () => {
    setDoneMsg(L.doneSkip);
    setStep("done");
  };

  return (
    <div className="border border-[#D9DEE6] bg-white p-5 text-[#18202E] shadow-[0_16px_40px_-24px_rgba(11,27,52,0.35)] sm:p-7" lang={lang}>
      {(step === "work" || step === "contact") && (
        <>
          <p className="text-sm font-semibold text-slate-600" aria-live="polite">
            {L.stepOf(step === "work" ? 1 : 2)}
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold leading-tight">{heading ?? L.heading}</h2>
          <p className="mt-1 text-sm text-slate-600">{subheading ?? L.sub}</p>

          {step === "work" && (
            <form onSubmit={onWork} className="mt-5 space-y-5" noValidate>
              <div className="block">
                <span className="text-sm font-semibold">{L.which}</span>
                <div className="mt-1.5">
                  <Select
                    aria-label={L.which}
                    options={options.map((o) => ({ value: o.slug, label: o.label, hint: o.hint }))}
                    value={service}
                    onValueChange={setService}
                    placeholder={L.whichPh}
                    searchPlaceholder={lang === "hi" ? "काम खोजें, जैसे RC, लाइसेंस" : "Search, e.g. RC, licence"}
                    className={pick}
                  />
                </div>
              </div>

              {service === "other" && (
                <input type="text" aria-label={L.other} value={otherText} onChange={(e) => setOtherText(e.target.value)} placeholder={L.otherPh} className={field} />
              )}

              <RtoLocationFields data={picker} value={loc} onChange={setLoc} lang={lang} fieldClass={pick} />

              {error && (
                <p className="text-sm font-medium text-red-700" role="alert">
                  {error}
                </p>
              )}

              <button type="submit" className={primaryBtn}>
                {L.next}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <p className="flex items-center justify-center gap-1.5 text-xs text-slate-500">
                <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                {L.trust}
              </p>
            </form>
          )}

          {step === "contact" && (
            <form onSubmit={onAsk} className="mt-5 space-y-5" noValidate>
              <p className="border-l-4 border-[var(--k-submit)] bg-slate-50 p-3 text-sm text-slate-700">
                <span className="font-semibold">{chosen?.slug === "other" ? otherText.trim() || chosen.label : chosen?.label}</span>
                {" · "}
                {[where.city, where.state].filter(Boolean).join(", ")}
              </p>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="text-sm font-semibold">{L.name}</span>
                  <input type="text" required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder={L.namePh} className={field} />
                </label>
                <label className="block">
                  <span className="text-sm font-semibold">{L.phone}</span>
                  <div className="relative">
                    <span className="absolute left-3 top-[1.15rem] select-none text-sm font-medium text-slate-500">+91</span>
                    <input
                      type="tel"
                      inputMode="numeric"
                      required
                      maxLength={10}
                      autoComplete="tel-national"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                      placeholder={L.phonePh}
                      className={`${field} pl-11`}
                    />
                  </div>
                </label>
              </div>

              {error && (
                <p className="text-sm font-medium text-red-700" role="alert">
                  {error}
                </p>
              )}

              <div className="flex flex-col gap-2 sm:flex-row-reverse">
                <button type="submit" disabled={loading} className={`${primaryBtn} sm:flex-1`}>
                  {loading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
                  {loading ? L.sending : L.submit}
                  {!loading && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setError("");
                    setStep("work");
                  }}
                  disabled={loading}
                  className="min-h-13 px-5 py-3 text-sm font-semibold text-slate-600 underline underline-offset-4 hover:text-[#18202E] disabled:opacity-60"
                >
                  {L.back}
                </button>
              </div>
              <p className="flex items-center justify-center gap-1.5 text-xs text-slate-500">
                <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                {L.trust}
              </p>
            </form>
          )}
        </>
      )}

      {step === "docs" && (
        <>
          <div className="flex items-start gap-3 border-l-4 border-[#0F8A4B] bg-emerald-50 p-4" role="status">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0F8A4B]" aria-hidden="true" />
            <div className="text-sm text-emerald-950">
              <p className="font-semibold">{L.savedTitle(firstName)}</p>
              <p className="mt-0.5">{L.savedText(digits)}</p>
            </div>
          </div>

          <h2 className="mt-6 font-display text-xl font-semibold leading-tight">{L.fasterTitle}</h2>
          <p className="mt-1 text-sm text-slate-600">{L.fasterText}</p>

          <form onSubmit={onDocs} className="mt-5 space-y-4" noValidate>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="block">
                <span className="text-sm font-semibold">{L.vno}</span>
                <input type="text" value={vehicleNo} onChange={(e) => setVehicleNo(e.target.value.toUpperCase())} placeholder={L.vnoPh} className={`${field} uppercase`} />
              </label>
              <div className="block">
                <span className="text-sm font-semibold">{L.idType}</span>
                <div className="mt-1.5">
                  <Select
                    aria-label={L.idType}
                    options={ID_TYPES[lang]}
                    value={idType}
                    onValueChange={setIdType}
                    placeholder={L.idPick}
                    searchable={false}
                    className={pick}
                  />
                </div>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold">{L.files}</p>
              <p className="text-xs text-slate-500">{L.filesHint}</p>
              <input
                ref={fileInput}
                id={`${source}-files`}
                type="file"
                multiple
                accept={ACCEPT.join(",")}
                onChange={(e) => onPickFiles(e.target.files)}
                className="sr-only"
                disabled={files.length >= MAX_FILES}
              />
              <label
                htmlFor={`${source}-files`}
                className={`mt-2 flex min-h-12 cursor-pointer items-center justify-center gap-2 border-2 border-dashed px-4 py-3 text-sm font-semibold ${
                  files.length >= MAX_FILES ? "cursor-not-allowed border-slate-200 text-slate-400" : "border-slate-300 text-[#1D5BD8] hover:border-[#1D5BD8]"
                }`}
              >
                <FileUp className="h-5 w-5" aria-hidden="true" />
                {L.choose}
              </label>
              {files.length > 0 && (
                <ul className="mt-2 divide-y divide-slate-200 border border-slate-200 text-sm">
                  {files.map((f, i) => (
                    <li key={`${f.name}-${i}`} className="flex items-center justify-between gap-3 px-3 py-2">
                      <span className="truncate">{f.name}</span>
                      <button
                        type="button"
                        onClick={() => setFiles((prev) => prev.filter((_, j) => j !== i))}
                        className="flex shrink-0 items-center gap-1 text-xs font-semibold text-slate-500 hover:text-red-700"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                        {L.remove}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <p className="flex items-start gap-1.5 text-xs text-slate-600">
              <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" aria-hidden="true" />
              {L.privacy}
            </p>

            {error && (
              <p className="text-sm font-medium text-red-700" role="alert">
                {error}
              </p>
            )}

            <div className="flex flex-col gap-2 sm:flex-row">
              <button type="submit" disabled={loading} className={`${primaryBtn} sm:flex-1`}>
                {loading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
                {loading ? L.uploading : L.upload}
              </button>
              <button
                type="button"
                onClick={onSkip}
                disabled={loading}
                className="min-h-13 px-5 py-3 text-sm font-semibold text-slate-600 underline underline-offset-4 hover:text-[#18202E] disabled:opacity-60"
              >
                {L.skip}
              </button>
            </div>
          </form>
        </>
      )}

      {step === "done" && (
        <div role="status">
          <div className="flex h-12 w-12 items-center justify-center bg-emerald-100 text-emerald-700">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="mt-4 font-display text-2xl font-semibold">{L.doneTitle}</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{L.savedText(digits)}</p>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{doneMsg}</p>
        </div>
      )}
    </div>
  );
}
