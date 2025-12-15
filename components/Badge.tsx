const tone: Record<string, string> = {
  high: "bg-emerald-100 text-emerald-800",
  medium: "bg-amber-100 text-amber-800",
  unmatched: "bg-slate-200 text-slate-700",
  connected: "bg-emerald-100 text-emerald-800",
  disconnected: "bg-rose-100 text-rose-800"
};

export function Badge({ label }: { label: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
        tone[label] || "bg-slate-100 text-slate-800"
      }`}
    >
      {label}
    </span>
  );
}


