export default function SectionDivider() {
  return (
    <div
      aria-hidden="true"
      data-testid="section-divider"
      className="relative z-20 w-full bg-[#000000] px-4 sm:px-6"
    >
      <div className="mx-auto w-full max-w-[1220px]">
        <div className="section-silver-divider" />
      </div>
    </div>
  );
}
