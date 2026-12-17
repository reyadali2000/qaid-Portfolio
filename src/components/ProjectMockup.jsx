export default function ProjectMockup({ image, label }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#121215]">
      <img
        src={image}
        alt={label}
        loading="lazy"
        className="h-full w-full object-cover object-top"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#080808]/90 via-[#080808]/40 to-transparent px-2.5 pt-5 pb-2">
        <span className="inline-block rounded-full border border-white/15 bg-[#080808]/75 px-2 py-0.5 text-[9px] font-medium text-[#f5f5f5] backdrop-blur-sm">
          {label}
        </span>
      </div>
    </div>
  );
}
