interface SectionSignpostProps {
  label: string;
  className?: string;
}

export default function SectionSignpost({
  label,
  className = '',
}: SectionSignpostProps) {
  return (
    <div
      data-testid={`section-signpost-${label.toLowerCase()}`}
      className={`flex select-none items-center justify-center gap-4 ${className}`}
    >
      <span
        aria-hidden="true"
        className="h-px w-10 bg-gradient-to-r from-transparent to-[#EAE6E3]/[0.16] sm:w-16"
      />
      <span className="font-display pl-[0.42em] text-[11px] font-medium uppercase tracking-[0.42em] text-[#EAE6E3]/[0.36] sm:text-xs">
        {label}
      </span>
      <span
        aria-hidden="true"
        className="h-px w-10 bg-gradient-to-l from-transparent to-[#EAE6E3]/[0.16] sm:w-16"
      />
    </div>
  );
}
