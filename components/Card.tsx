type CardProps = {
  title: string;
  hint?: string;
  children: React.ReactNode;
  className?: string;
};

export function Card({ title, hint, children, className = "" }: CardProps) {
  return (
    <div
      className={`rounded-lg border border-slate-200 bg-white p-4 shadow-sm ${className}`}
    >
      <div className="mb-2">
        <div className="font-semibold text-slate-900">{title}</div>
        {hint && <p className="text-sm text-slate-600">{hint}</p>}
      </div>
      {children}
    </div>
  );
}


