const callesH = [40, 96, 152, 208, 264, 320, 376, 430];
const callesV = [34, 88, 142, 196];

const marcadores = [
  { x: 40, y: 264, color: "#ef4444" },
  { x: 142, y: 152, color: "#3b82f6" },
  { x: 196, y: 320, color: "#ef4444" },
];

export default function TelefonoMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[300px] select-none">
      <div
        className="absolute -inset-10 rounded-full bg-brand-gold/25 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative aspect-[9/19] w-full rounded-[2.4rem] bg-gradient-to-b from-brand-blue to-brand-navy p-2 shadow-2xl ring-1 ring-white/15">
        <div className="relative h-full w-full overflow-hidden rounded-[1.9rem] bg-[#0b1730]">
          <svg
            viewBox="0 0 220 450"
            className="absolute inset-0 h-full w-full"
            aria-hidden="true"
            preserveAspectRatio="xMidYMid slice"
          >
            <rect width="220" height="450" fill="#0b1730" />

            <g stroke="#1c3157" strokeWidth="6" strokeLinecap="round">
              {callesH.map((y) => (
                <line key={`h${y}`} x1="-10" y1={y} x2="230" y2={y} />
              ))}
              {callesV.map((x) => (
                <line key={`v${x}`} x1={x} y1="-10" x2={x} y2="460" />
              ))}
            </g>

            <g stroke="#243c66" strokeWidth="2.5" strokeLinecap="round">
              <line x1="-10" y1="68" x2="230" y2="68" />
              <line x1="-10" y1="180" x2="230" y2="180" />
              <line x1="-10" y1="348" x2="230" y2="348" />
              <line x1="65" y1="-10" x2="65" y2="460" />
              <line x1="170" y1="-10" x2="170" y2="460" />
            </g>

            <polyline
              points="40,264 40,208 88,208 88,152 142,152 142,264 196,264 196,320"
              fill="none"
              stroke="#ffb20f"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {marcadores.map((marcador) => (
              <g key={`${marcador.x}-${marcador.y}`}>
                <circle cx={marcador.x} cy={marcador.y} r="11" fill={marcador.color} opacity="0.22" />
                <circle cx={marcador.x} cy={marcador.y} r="6" fill={marcador.color} stroke="#ffffff" strokeWidth="1.5" />
              </g>
            ))}

            <circle cx="196" cy="320" r="13" fill="#22c55e" opacity="0.25" />
            <circle cx="196" cy="320" r="7" fill="#22c55e" stroke="#ffffff" strokeWidth="2" />
          </svg>

          <div className="relative z-10 flex items-center justify-between bg-[#1a7f4b] px-4 pt-3 pb-8 text-[11px] font-semibold text-white">
            <span>14:06</span>
            <span className="flex items-center gap-1" aria-hidden="true">
              <svg viewBox="0 0 16 12" className="h-2.5 w-4 fill-current">
                <rect x="0" y="8" width="3" height="4" rx="1" />
                <rect x="4.3" y="5.5" width="3" height="6.5" rx="1" />
                <rect x="8.6" y="3" width="3" height="9" rx="1" />
                <rect x="12.9" y="0" width="3" height="12" rx="1" />
              </svg>
              <svg viewBox="0 0 14 12" className="h-2.5 w-3.5 fill-current">
                <path d="M7 11 0 3.2A9 9 0 0 1 14 3.2L7 11z" />
              </svg>
              <span className="text-[10px]">86%</span>
            </span>
          </div>

          <div className="relative z-10 mx-3 -mt-4 rounded-2xl bg-white/95 p-3 shadow-lg">
            <p className="text-[10px] font-bold text-[#0b1d3a]">Recorrido 103</p>
            <div className="mt-2 space-y-1.5 text-[9px] text-[#56647d]">
              <p className="flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-[#ef4444]" /> Ruta 100 <span className="ml-auto font-semibold text-[#0b1d3a]">12.8 km</span>
              </p>
              <p className="flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-[#3b82f6]" /> Escuela P&amp;D <span className="ml-auto font-semibold text-[#0b1d3a]">9.5 km</span>
              </p>
            </div>
          </div>

          <div className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-around border-t border-white/10 bg-[#0b1730]/95 py-2.5">
            {["Rastreo", "Historial", "Configuración"].map((etiqueta, indice) => (
              <span
                key={etiqueta}
                className={`flex flex-col items-center gap-1 text-[7px] ${
                  indice === 0 ? "text-[#ffb20f]" : "text-white/45"
                }`}
              >
                <svg viewBox="0 0 20 20" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
                  {indice === 0 && <path d="M10 2a6 6 0 0 0-6 6c0 4.5 6 10 6 10s6-5.5 6-10a6 6 0 0 0-6-6zm0 8.5A2.5 2.5 0 1 1 10 5.5a2.5 2.5 0 0 1 0 5z" />}
                  {indice === 1 && <path d="M3 4h14v2H3zm0 5h14v2H3zm0 5h10v2H3z" />}
                  {indice === 2 && <path d="M10 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm7.4 4.6 1.7 1.7-1.4 1.4-1.7-1.7a7 7 0 0 1-1.6.9l-.3 2.1h-2l-.3-2.1a7 7 0 0 1-1.6-.9l-1.7 1.7-1.4-1.4 1.7-1.7a7 7 0 0 1-.9-1.6L5 12.4v-2l2.1-.3c.2-.6.5-1.1.9-1.6L6.3 6.8 7.7 5.4l1.7 1.7c.5-.4 1-.7 1.6-.9l.3-2.1h2l.3 2.1c.6.2 1.1.5 1.6.9l1.7-1.7 1.4 1.4-1.7 1.7c.4.5.7 1 .9 1.6l2.1.3v2l-2.1.3c-.2.6-.5 1.1-.9 1.6z" />}
                </svg>
                {etiqueta}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute -bottom-8 -left-12 w-28 -rotate-6 rounded-2xl bg-gradient-to-b from-[#3a3a3c] to-[#1c1c1e] p-3 shadow-2xl ring-1 ring-black/40">
        <div className="h-20 rounded-xl bg-gradient-to-b from-[#262628] to-[#1a1a1c] shadow-inner" />
        <div className="mt-2.5 flex items-center justify-center gap-1.5">
          <span className="size-1.5 rounded-full bg-[#22c55e] shadow-[0_0_6px_#22c55e]" />
          <span className="text-[7px] font-bold tracking-widest text-white/50">GPS</span>
        </div>
      </div>
    </div>
  );
}
