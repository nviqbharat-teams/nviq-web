"use client";

import React from "react";

interface PanicButtonDiagramProps {
  vehicleId: string;
  isGoods: boolean;
  vehicleLabel: string;
  seats: number;
  passengerButtons: number;
  leftSide: number;
  rightSide: number;
  totalButtons: number;
  lang?: "en" | "hi";
}

const T = {
  en: {
    goodsCabin: "Goods Cabin",
    cab: (s: number) => `${s}-Seater Cab / SUV`,
    tempo: (s: number) => `${s}-Seater Tempo / Van`,
    minibus: (s: number) => `${s}-Seater Minibus`,
    bus: (s: number) => `${s}-Seater Bus`,
    driverLegend: "Driver (D)",
    passLegend: (n: number) => `Passenger (P1–P${n})`,
    sidesLegend: (l: number, r: number) => `Window Sides (L1–L${l}, R1–R${r})`,
    front: "FRONT",
    rear: "REAR",
    tanker: "TANKER BODY",
    tipper: "TIPPER / DUMPER BED",
    cargo: "CARGO BODY",
    leftSide: (n: number) => `LEFT WINDOW SIDE · ${n} buttons`,
    rightSide: (n: number) => `RIGHT WINDOW SIDE · ${n} buttons`,
    aisle: "AISLE",
  },
  hi: {
    goodsCabin: "मालवाहक केबिन",
    cab: (s: number) => `${s}-सीटर कैब / SUV`,
    tempo: (s: number) => `${s}-सीटर टेम्पो / वैन`,
    minibus: (s: number) => `${s}-सीटर मिनीबस`,
    bus: (s: number) => `${s}-सीटर बस`,
    driverLegend: "ड्राइवर (D)",
    passLegend: (n: number) => `सवारी (P1–P${n})`,
    sidesLegend: (l: number, r: number) => `खिड़की की तरफ (L1–L${l}, R1–R${r})`,
    front: "आगे",
    rear: "पीछे",
    tanker: "टैंकर बॉडी",
    tipper: "टिपर / डम्पर बॉडी",
    cargo: "माल बॉडी",
    leftSide: (n: number) => `बाईं खिड़की · ${n} बटन`,
    rightSide: (n: number) => `दाईं खिड़की · ${n} बटन`,
    aisle: "रास्ता",
  },
} as const;

function Pin({ x, y, label, role }: { x: number; y: number; label: string; role: "driver" | "passenger" }) {
  const fill = role === "driver" ? "#18202E" : "#DC2626";
  const ring = role === "driver" ? "#FFC61A" : "#FEE2E2";
  return (
    <g transform={`translate(${x}, ${y})`}>
      <circle r="13.5" fill={ring} />
      <circle r="10.5" fill={fill} stroke="#FFFFFF" strokeWidth="2" />
      <text
        textAnchor="middle"
        dominantBaseline="central"
        fill="#FFFFFF"
        fontSize="9"
        fontWeight="700"
        fontFamily="system-ui, -apple-system, sans-serif"
      >
        {label}
      </text>
    </g>
  );
}

function spreadPositions(count: number, startX: number, endX: number): number[] {
  if (count <= 0) return [];
  if (count === 1) return [(startX + endX) / 2];
  return Array.from({ length: count }, (_, i) => startX + ((endX - startX) * i) / (count - 1));
}

export function PanicButtonDiagram({
  vehicleId,
  isGoods,
  vehicleLabel,
  seats,
  passengerButtons,
  leftSide,
  rightSide,
  totalButtons,
  lang = "en",
}: PanicButtonDiagramProps) {
  const t = T[lang];
  const bandLabel = isGoods
    ? t.goodsCabin
    : seats <= 7
      ? t.cab(seats)
      : seats <= 13
        ? t.tempo(seats)
        : seats <= 23
          ? t.minibus(seats)
          : t.bus(seats);

  const bayXs = spreadPositions(Math.max(leftSide, rightSide), 156, 464);

  return (
    <div className="rounded-[14px] border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
        <p className="text-sm font-semibold text-[#18202E]">
          {vehicleLabel} <span className="text-slate-500">· {bandLabel}</span>
        </p>
        <div className="flex items-center gap-4 text-xs font-medium text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#18202E] ring-2 ring-[#FFC61A]" />
            {t.driverLegend}
          </span>
          {!isGoods && (
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#DC2626] ring-2 ring-[#FEE2E2]" />
              {seats <= 7 ? t.passLegend(passengerButtons) : t.sidesLegend(leftSide, rightSide)}
            </span>
          )}
        </div>
      </div>

      <svg
        viewBox="0 0 520 192"
        role="img"
        aria-label={`${bandLabel}: ${totalButtons}`}
        className="h-auto w-full"
      >
        <text x="20" y="16" fontSize="10" fontWeight="700" fill="#64748B" letterSpacing="0.8" fontFamily="system-ui, sans-serif">
          {t.front}
        </text>
        <text x="500" y="16" textAnchor="end" fontSize="10" fontWeight="700" fill="#64748B" letterSpacing="0.8" fontFamily="system-ui, sans-serif">
          {t.rear}
        </text>

        {isGoods ? (
          <>
            {vehicleId === "tanker" ? (
              <>
                <rect x="160" y="38" width="336" height="110" rx="55" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
                <line x1="250" y1="40" x2="250" y2="146" stroke="#E2E8F0" strokeWidth="2" />
                <line x1="406" y1="40" x2="406" y2="146" stroke="#E2E8F0" strokeWidth="2" />
                <text x="328" y="97" textAnchor="middle" fontSize="12" fontWeight="600" fill="#64748B" fontFamily="system-ui, sans-serif">
                  {t.tanker}
                </text>
              </>
            ) : vehicleId === "tipper" ? (
              <>
                <rect x="160" y="34" width="336" height="118" rx="8" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
                {[205, 265, 325, 385, 445].map((x) => (
                  <line key={x} x1={x} y1="36" x2={x} y2="150" stroke="#E2E8F0" strokeWidth="2" />
                ))}
                <text x="328" y="97" textAnchor="middle" fontSize="12" fontWeight="600" fill="#64748B" fontFamily="system-ui, sans-serif">
                  {t.tipper}
                </text>
              </>
            ) : (
              <>
                <rect x="160" y="34" width="336" height="118" rx="10" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" strokeDasharray="6 4" />
                <text x="328" y="97" textAnchor="middle" fontSize="12" fontWeight="600" fill="#64748B" fontFamily="system-ui, sans-serif">
                  {t.cargo}
                </text>
              </>
            )}
            <rect x="24" y="34" width="128" height="118" rx="16" fill="#FFFFFF" stroke="#18202E" strokeWidth="2.4" />
            <path d="M 40 46 Q 31 93 40 140" fill="none" stroke="#CBD5E1" strokeWidth="3.5" strokeLinecap="round" />
            <rect x="86" y="106" width="34" height="28" rx="5" fill="#E2E8F0" stroke="#64748B" strokeWidth="1.5" />
            <text x="103" y="124" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#18202E" fontFamily="system-ui, sans-serif">
              DRV
            </text>
            <Pin x={66} y={120} label="D" role="driver" />
          </>
        ) : seats <= 7 ? (
          <>
            <rect x="28" y="34" width="460" height="122" rx="28" fill="#FFFFFF" stroke="#18202E" strokeWidth="2.4" />
            <path d="M 58 46 Q 45 95 58 144" fill="none" stroke="#CBD5E1" strokeWidth="3.5" strokeLinecap="round" />
            <rect x="108" y="50" width="36" height="28" rx="5" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="1.5" />
            <text x="126" y="68" textAnchor="middle" fontSize="9" fontWeight="600" fill="#475569" fontFamily="system-ui, sans-serif">
              PASS
            </text>
            <rect x="108" y="112" width="36" height="28" rx="5" fill="#E2E8F0" stroke="#64748B" strokeWidth="1.5" />
            <text x="126" y="130" textAnchor="middle" fontSize="9" fontWeight="700" fill="#18202E" fontFamily="system-ui, sans-serif">
              DRV
            </text>
            <rect x="232" y="48" width="36" height="94" rx="7" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="1.5" />
            <text x="250" y="99" textAnchor="middle" fontSize="9" fontWeight="600" fill="#475569" fontFamily="system-ui, sans-serif">
              ROW 2
            </text>
            {seats >= 6 && (
              <>
                <rect x="360" y="50" width="36" height="90" rx="7" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="1.5" />
                <text x="378" y="99" textAnchor="middle" fontSize="9" fontWeight="600" fill="#475569" fontFamily="system-ui, sans-serif">
                  ROW 3
                </text>
              </>
            )}
            <Pin x={82} y={126} label="D" role="driver" />
            <Pin x={126} y={34} label="P1" role="passenger" />
            {passengerButtons >= 3 ? (
              <>
                <Pin x={250} y={34} label="P2" role="passenger" />
                <Pin x={378} y={156} label="P3" role="passenger" />
              </>
            ) : (
              <Pin x={286} y={95} label="P2" role="passenger" />
            )}
          </>
        ) : (
          <>
            <rect x="20" y="34" width="480" height="122" rx={seats <= 13 ? 18 : 14} fill="#FFFFFF" stroke="#18202E" strokeWidth="2.4" />
            <path d="M 38 46 Q 28 95 38 144" fill="none" stroke="#CBD5E1" strokeWidth="3.5" strokeLinecap="round" />

            <text x="310" y="21" textAnchor="middle" fontSize="10" fontWeight="700" fill="#64748B" fontFamily="system-ui, sans-serif">
              {t.leftSide(leftSide)}
            </text>
            <text x="310" y="182" textAnchor="middle" fontSize="10" fontWeight="700" fill="#64748B" fontFamily="system-ui, sans-serif">
              {t.rightSide(rightSide)}
            </text>

            <line x1="120" y1="95" x2="120" y2="154" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="4 3" />
            <rect x="72" y="114" width="30" height="26" rx="5" fill="#E2E8F0" stroke="#64748B" strokeWidth="1.5" />
            <text x="87" y="131" textAnchor="middle" fontSize="9" fontWeight="700" fill="#18202E" fontFamily="system-ui, sans-serif">
              DRV
            </text>
            <Pin x={52} y={127} label="D" role="driver" />

            <rect x="132" y="85" width="356" height="20" rx="4" fill="#F8FAFC" />
            <text x="310" y="98" textAnchor="middle" fontSize="9" fontWeight="700" fill="#94A3B8" letterSpacing="2" fontFamily="system-ui, sans-serif">
              {t.aisle}
            </text>

            {bayXs.map((x, idx) => (
              <g key={idx}>
                <rect x={x - 14} y="48" width="28" height="32" rx="4" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="1.3" />
                <rect x={x - 14} y="110" width="28" height="32" rx="4" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="1.3" />
                {idx < leftSide && <Pin x={x} y={34} label={`L${idx + 1}`} role="passenger" />}
                {idx < rightSide && <Pin x={x} y={156} label={`R${idx + 1}`} role="passenger" />}
              </g>
            ))}
          </>
        )}
      </svg>
    </div>
  );
}
