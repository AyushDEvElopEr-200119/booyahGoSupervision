const marks: Record<string, { fg: string; label: string }> = {
  "Oman Air": { fg: "#0E6E6E", label: "WY" },
  Emirates: { fg: "#D71920", label: "EK" },
  flydubai: { fg: "#F58220", label: "FZ" },
  "Qatar Airways": { fg: "#5C0632", label: "QR" },
  IndiGo: { fg: "#14225A", label: "6E" },
};

/** Airline mark: typographic monogram on a neutral tile with a brand-colour rule. */
export function AirlineLogo({ name, size = 48 }: { name: string; size?: number }) {
  const mark = marks[name] ?? { fg: "#0B3A97", label: name.slice(0, 2) };
  return (
    <span
      className="relative flex shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-border bg-surface font-extrabold tracking-tight"
      style={{ width: size, height: size, color: mark.fg, fontSize: size * 0.32 }}
      aria-label={name}
    >
      {mark.label}
      <span className="absolute inset-x-0 bottom-0 h-[3px]" style={{ background: mark.fg }} />
    </span>
  );
}
