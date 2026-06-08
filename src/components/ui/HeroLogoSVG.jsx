export default function HeroLogoSVG() {
  return (
    <svg width="100%" viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg" style={{maxWidth:'460px',overflow:'visible'}}>
      <rect width="500" height="500" fill="#050A0F" rx="20"/>
      <g transform="translate(250,230)">
        <circle cx="0" cy="0" r="160" fill="rgba(255,45,120,0.04)"/>
        <circle cx="0" cy="0" r="120" fill="rgba(123,97,255,0.05)"/>
        <circle cx="0" cy="0" r="190" fill="none" stroke="#FF2D78" strokeWidth="1" strokeDasharray="6 12" strokeOpacity="0.25">
          <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="30s" repeatCount="indefinite"/>
        </circle>
        <circle cx="0" cy="0" r="160" fill="none" stroke="#FF2D78" strokeWidth="1.5" strokeOpacity="0.5"/>
        <circle cx="0" cy="0" r="160" fill="none" stroke="#FF2D78" strokeWidth="1.5" strokeDasharray="5 12" strokeOpacity="0.6">
          <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="18s" repeatCount="indefinite"/>
        </circle>
        <circle cx="0" cy="0" r="125" fill="none" stroke="#7B61FF" strokeWidth="1" strokeDasharray="3 16" strokeOpacity="0.5">
          <animateTransform attributeName="transform" type="rotate" from="360" to="0" dur="12s" repeatCount="indefinite"/>
        </circle>
        <g>
          <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="18s" repeatCount="indefinite"/>
          <circle cx="160" cy="0" r="7" fill="#FF2D78" opacity="1"/>
          <circle cx="-160" cy="0" r="5" fill="#FF2D78" opacity="0.6"/>
          <circle cx="0" cy="160" r="6" fill="#7B61FF" opacity="0.8"/>
          <circle cx="0" cy="-160" r="4" fill="#7B61FF" opacity="0.5"/>
        </g>
        <g>
          <animateTransform attributeName="transform" type="rotate" from="45" to="405" dur="12s" repeatCount="indefinite"/>
          <circle cx="125" cy="0" r="5" fill="#00FFB2" opacity="0.9"/>
          <circle cx="-125" cy="0" r="4" fill="#7B61FF" opacity="0.6"/>
        </g>
        <polygon points="0,-100 87,-50 87,50 0,100 -87,50 -87,-50" fill="#0C1520" stroke="#FF2D78" strokeWidth="1.5" strokeOpacity="0.7"/>
        <polygon points="0,-76 66,-38 66,38 0,76 -66,38 -66,-38" fill="none" stroke="#7B61FF" strokeWidth="1" strokeOpacity="0.4"/>
        <rect x="-58" y="-48" width="17" height="68" fill="#FF2D78" rx="4"/>
        <rect x="-58" y="8" width="44" height="14" fill="#FF2D78" rx="4"/>
        <rect x="10" y="-48" width="17" height="68" fill="#7B61FF" rx="4"/>
        <rect x="10" y="8" width="44" height="14" fill="#7B61FF" rx="4"/>
        <line x1="-10" y1="-28" x2="10" y2="-28" stroke="#00FFB2" strokeWidth="2.5" strokeLinecap="round">
          <animate attributeName="opacity" values="0.2;1;0.2" dur="1.8s" repeatCount="indefinite"/>
        </line>
        <line x1="-10" y1="-14" x2="10" y2="-14" stroke="#00FFB2" strokeWidth="2.5" strokeLinecap="round">
          <animate attributeName="opacity" values="0.1;0.8;0.1" dur="2.3s" repeatCount="indefinite"/>
        </line>
        <line x1="-10" y1="0" x2="10" y2="0" stroke="#00FFB2" strokeWidth="2.5" strokeLinecap="round">
          <animate attributeName="opacity" values="0.05;0.6;0.05" dur="2.9s" repeatCount="indefinite"/>
        </line>
        <text x="-112" y="12" fontFamily="monospace" fontSize="34" fill="#FF2D78" opacity="0.35" textAnchor="middle">{'<'}</text>
        <text x="114" y="12" fontFamily="monospace" fontSize="34" fill="#7B61FF" opacity="0.35" textAnchor="middle">{'/>'}</text>
        <circle cx="98" cy="-58" r="4" fill="#00FFB2" opacity="0.7"/>
        <circle cx="-98" cy="-58" r="3" fill="#FF2D78" opacity="0.5"/>
        <circle cx="100" cy="54" r="3.5" fill="#7B61FF" opacity="0.6"/>
        <circle cx="-100" cy="54" r="3" fill="#00FFB2" opacity="0.4"/>
      </g>
      <text x="250" y="408" fontFamily="sans-serif" fontSize="22" fontWeight="800" fill="#E8F4FF" textAnchor="middle" letterSpacing="5">LAILA LIBOURKI</text>
      <line x1="130" y1="420" x2="370" y2="420" stroke="#FF2D78" strokeWidth="0.8" opacity="0.5"/>
      <text x="250" y="440" fontFamily="monospace" fontSize="9.5" fill="#5A7A96" textAnchor="middle" letterSpacing="3">FULL STACK ENGINEER JUNIOR</text>
    </svg>
  );
}
