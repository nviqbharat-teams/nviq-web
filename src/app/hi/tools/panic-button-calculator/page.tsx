import { Metadata } from "next";
import Link from "next/link";
import ToolPage, { toolStates } from "@/components/tools/tool-page";
import { PanicButtonCalculator } from "@/components/tools/panic-button-calculator";
import { BASE_URL } from "@/components/landing/landing-shared";
import { BUTTON_SOURCES } from "@/data/panic-buttons";
import { hiAlternates } from "@/lib/hreflang";

const path = "/hi/tools/panic-button-calculator";
const title = "गाड़ी में कितने पैनिक बटन लगेंगे? सीटों के हिसाब से जांचें";
const description =
  "RC पर लिखी सीटों की संख्या डालकर देखें कि आपकी बस, स्कूल बस, टैक्सी, टेम्पो ट्रैवलर या ट्रक में कितने AIS 140 पैनिक बटन लगेंगे और कहां लगेंगे।";

export const metadata: Metadata = {
  title,
  description,
  alternates: hiAlternates("/tools/panic-button-calculator"),
  openGraph: { title, description, url: `${BASE_URL}${path}`, siteName: "NViQ", locale: "hi_IN", type: "website" },
};

const HI_BANDS = [
  { label: "5 सीटों तक (टैक्सी / कैब)", driver: 1, passenger: 2, where: "1 आगे सवारी की तरफ, 1 पिछली पंक्ति में" },
  { label: "6 से 7 सीटें (SUV / वैन)", driver: 1, passenger: 3, where: "आगे की तरफ + दूसरी व तीसरी पंक्ति में" },
  { label: "8 से 13 सीटें (टेम्पो ट्रैवलर)", driver: 1, passenger: 6, where: "बाईं खिड़की पर 3 और दाईं खिड़की पर 3 (हर पंक्ति में)" },
  { label: "14 से 23 सीटें (मिनीबस)", driver: 1, passenger: 8, where: "बाईं खिड़की पर 4 और दाईं खिड़की पर 4" },
  { label: "24 से 35 सीटें (बस)", driver: 1, passenger: 10, where: "बाईं खिड़की पर 5 और दाईं खिड़की पर 5" },
  { label: "36 से 45+ सीटें (बड़ी बस)", driver: 1, passenger: 12, where: "दोनों तरफ खिड़की के खंभों पर बराबर दूरी पर (46+ पर 7–7)" },
];

const HI_FAQS = [
  { q: "5-सीटर या 7-सीटर टैक्सी में कितने पैनिक बटन चाहिए?", a: "5-सीटर में कम से कम 3 (1 अलग ड्राइवर बटन + 1 आगे सवारी तरफ + 1 पिछली पंक्ति) और 3-पंक्ति वाली 7-सीटर में 4 बटन।" },
  { q: "टेम्पो ट्रैवलर या मिनीबस में कितने पैनिक बटन लगते हैं?", a: "रास्ते के दोनों तरफ (बाईं और दाईं खिड़की) हर बैठने की पंक्ति पर 1 बटन होना चाहिए — 8–13 सीट में आमतौर पर 7 (1 ड्राइवर + 3 बाएं + 3 दाएं) और 14–23 सीट में 9 बटन।" },
  { q: "बस में कितने पैनिक बटन लगते हैं?", a: "1 अलग ड्राइवर बटन और दोनों खिड़की की तरफ हर सीटिंग बे पर 1-1 बटन (24–35 सीट में 11, 36–45 सीट में 13 और 46+ सीट में 15 बटन)।" },
  { q: "क्या ट्रक में भी पैनिक बटन ज़रूरी है?", a: "हां, जब ट्रक में VLTD अनिवार्य हो तो ड्राइवर की पहुंच में 1 पैनिक बटन होना ज़रूरी है।" },
];

const linkCls = "font-semibold text-blue-700 underline underline-offset-2";

export default function Page() {
  return (
    <ToolPage
      path={path}
      lang="hi"
      name="पैनिक बटन कैलकुलेटर"
      h1="मेरी गाड़ी में कितने पैनिक बटन लगेंगे?"
      intro="RC पर लिखी बैठने की क्षमता चुनें और देखें कि ड्राइवर व दोनों तरफ की सवारी सीटों के लिए कितने बटन और कहां लगेंगे।"
      faqs={HI_FAQS}
      twin={{ href: "/tools/panic-button-calculator", label: "Read in English" }}
    >
      <PanicButtonCalculator states={toolStates()} defaultState="rajasthan" lang="hi" />

      <section className="mt-12" aria-labelledby="table-title-hi">
        <h2 id="table-title-hi" className="text-2xl font-black">सीटों के हिसाब से पैनिक बटन</h2>
        <p className="mt-3 text-gray-700">
          हर बैठने की पंक्ति और खिड़की की तरफ सवारी के लिए आसान पहुंच वाला पैनिक बटन होना चाहिए, और ड्राइवर के लिए 1 अलग बटन होता है।
        </p>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b-2 border-gray-300">
                {["सीटें", "ड्राइवर", "सवारी", "कुल", "सवारी बटन कहां लगेंगे"].map((h) => (
                  <th key={h} scope="col" className="py-2 pr-4 font-bold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {HI_BANDS.map((b) => (
                <tr key={b.label} className="border-b border-gray-200 align-top">
                  <th scope="row" className="py-3 pr-4 font-semibold">{b.label}</th>
                  <td className="py-3 pr-4">{b.driver}</td>
                  <td className="py-3 pr-4">{b.passenger}</td>
                  <td className="py-3 pr-4 font-bold">{b.driver + b.passenger}</td>
                  <td className="py-3">{b.where}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-gray-700">
          फिटनेस से पहले जांच लें कि हर बटन दबाने पर कंट्रोल रूम तक अलर्ट जाता है।{" "}
          <Link href="/hi/guides/vltd-panic-buttons" className={linkCls}>पैनिक बटन कैसे चेक होता है</Link> पढ़ें।
        </p>
        <h3 className="mt-8 font-bold">आधिकारिक स्रोत</h3>
        <ul className="mt-2 space-y-1.5 text-sm">
          {Object.values(BUTTON_SOURCES).map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className={linkCls}>{s.name}</a>
            </li>
          ))}
        </ul>
      </section>
    </ToolPage>
  );
}
