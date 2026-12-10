export default function Blobs() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* flowing contour lines, top left */}
      <svg className="absolute -left-24 top-[6%] h-[34rem] w-[34rem] text-dusty/30 animate-float-slow" viewBox="0 0 400 400" fill="none">
        {[0, 1, 2, 3, 4].map((i) => (
          <path
            key={i}
            d={`M-20 ${90 + i * 44}c70-${30 + i * 8} 130 ${20 + i * 6} 200-${10 + i * 4}s150 ${30 + i * 5} 240 ${-6 + i * 3}`}
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        ))}
      </svg>

      {/* pixel/dot grid, right side */}
      <svg className="absolute -right-16 top-[34%] h-[30rem] w-[30rem] text-plum/15" viewBox="0 0 300 300">
        {Array.from({ length: 8 }).map((_, r) =>
          Array.from({ length: 8 }).map((__, c) => (
            <rect
              key={`${r}-${c}`}
              x={c * 34 + 10}
              y={r * 34 + 10}
              width={(r + c) % 4 === 0 ? 10 : 5}
              height={(r + c) % 4 === 0 ? 10 : 5}
              rx="1.5"
              fill="currentColor"
              opacity={(r + c) % 3 === 0 ? 0.9 : 0.4}
            />
          ))
        )}
      </svg>

      {/* asymmetric wave band, bottom */}
      <svg className="absolute bottom-[-4%] left-[8%] h-[26rem] w-[46rem] text-blush/35 animate-float-slow" style={{ animationDelay: '-4s' }} viewBox="0 0 600 260" fill="none">
        <path d="M0 160c90-70 170 40 280-10s200-90 320-30" stroke="currentColor" strokeWidth="60" strokeLinecap="round" opacity="0.4" />
        <path d="M0 190c100-60 180 30 290-16s190-70 310-24" stroke="#B995B8" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
      </svg>

      {/* thin arch outline, mid left */}
      <svg className="absolute left-[38%] top-[58%] h-80 w-56 text-mauve/40" viewBox="0 0 140 220" fill="none">
        <path d="M20 210V90a50 50 0 0 1 100 0v120" stroke="currentColor" strokeWidth="2" />
        <path d="M40 210V96a30 30 0 0 1 60 0v114" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 6" />
        <line x1="8" y1="210" x2="132" y2="210" stroke="currentColor" strokeWidth="2" />
      </svg>
    </div>
  );
}
