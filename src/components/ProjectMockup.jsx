export default function ProjectMockup({ image, label }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-muted">
      <img
        src={image}
        alt={label}
        loading="lazy"
        className="h-full w-full object-cover object-top"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent px-2.5 pt-5 pb-2">
        <span className="inline-block rounded-full border border-white/15 bg-black/75 px-2 py-0.5 text-[9px] font-medium text-white backdrop-blur-sm">
          {label}
        </span>
      </div>
    </div>
  );
}
