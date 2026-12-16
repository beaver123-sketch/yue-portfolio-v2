// A sequence of offset ellipses, drawn once. Only the outer plane follows the pointer.
export function Orbit() {
  return <div className="studio-orbit" aria-hidden="true">
    <svg viewBox="-230 -205 460 410" fill="none">
      <defs>
        <linearGradient id="brass" gradientUnits="userSpaceOnUse" x1="-170" y1="-85" x2="140" y2="110">
          <stop stopColor="#805126"/><stop offset=".28" stopColor="#c6934b"/>
          <stop offset=".5" stopColor="#e6c990"/><stop offset=".75" stopColor="#99612f"/>
          <stop offset="1" stopColor="#cf9d5d"/>
        </linearGradient>
      </defs>
      <g stroke="url(#brass)" strokeWidth=".88" strokeOpacity=".87" transform="rotate(-22)">
        {Array.from({ length: 64 }, (_, i) => {
          const t = i / 63;
          return <ellipse key={i} rx="134" ry="80" transform={`translate(${(t-.5)*148} ${22*Math.sin(t*2*Math.PI)}) rotate(${t*155-65})`} />;
        })}
      </g>
    </svg>
  </div>;
}
