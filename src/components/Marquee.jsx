const TEXT = 'DESIGN · CODE · PERFORMANCE · EXPERIENCE · '

export default function Marquee() {
  return (
    <div className="bg-green py-4 overflow-hidden">
      <div className="marquee-track text-white text-sm tracking-widest font-medium">
        <span className="px-4 whitespace-nowrap">{TEXT.repeat(4)}</span>
        <span className="px-4 whitespace-nowrap">{TEXT.repeat(4)}</span>
      </div>
    </div>
  )
}
