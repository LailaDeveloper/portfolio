import styles from './ButterflyLogo.module.css';

/**
 * The exact "CodeButterfly" mark — a white embossed badge with tech motifs
 * (binary, chevrons, JSON, circuits, punctuation). Paths are kept verbatim;
 * the only change from the source artwork is grouping the wings and body
 * into independently-animatable <g> elements for the intro's split effect.
 */
export default function ButterflyLogo({
  visible = false,
  split = false,
  splitWide = false,
  accentLeft = '#18b6d6',
  accentRight = '#c8862a',
  accentBody = '#0f6e56',
  className = '',
}) {
  return (
    <svg
      viewBox="0 0 1100 1000"
      className={`${styles.svg} ${visible ? styles.visible : ''} ${split ? styles.split : ''} ${splitWide ? styles.splitWide : ''} ${className}`}
      role="img"
      aria-label="Papillon logo Laila Libourki"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>Butterfly.exe</title>
      <desc>Illustration d&apos;un papillon mécanique gaufré blanc, orné de motifs de code : binaire, chevrons, JSON, circuits imprimés.</desc>

      <defs>
        <linearGradient id="bfy-shell" x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="45%" stopColor="#f2f0e9" />
          <stop offset="100%" stopColor="#d9d6c9" />
        </linearGradient>
        <filter id="bfy-softShadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="10" stdDeviation="14" floodColor="#000000" floodOpacity="0.28" />
        </filter>
        {/* carved/embossed panel look: a dark inset shadow (bottom-right) plus a
            bright inset highlight (top-left), like a pressed metal badge */}
        <filter id="bfy-emboss" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="9" result="blurDark" />
          <feOffset in="blurDark" dx="7" dy="10" result="offsetDark" />
          <feComposite in="SourceGraphic" in2="offsetDark" operator="out" result="innerCut1" />
          <feFlood floodColor="#2e2c24" floodOpacity="0.5" result="darkColor" />
          <feComposite in="darkColor" in2="innerCut1" operator="in" result="innerShadow" />

          <feGaussianBlur in="SourceAlpha" stdDeviation="8" result="blurLight" />
          <feOffset in="blurLight" dx="-6" dy="-8" result="offsetLight" />
          <feComposite in="SourceGraphic" in2="offsetLight" operator="out" result="innerCut2" />
          <feFlood floodColor="#ffffff" floodOpacity="0.85" result="lightColor" />
          <feComposite in="lightColor" in2="innerCut2" operator="in" result="innerHighlight" />

          <feMerge>
            <feMergeNode in="SourceGraphic" />
            <feMergeNode in="innerHighlight" />
            <feMergeNode in="innerShadow" />
          </feMerge>
        </filter>
      </defs>

      {/* ══════════ LEFT WING (upper + lower + antenna) ══════════ */}
      <g className={styles.leftWing} filter="url(#bfy-softShadow)">
        <path
          d="M540 430
             C 460 300, 300 120, 150 90
             C 40 68, 20 150, 45 230
             C 70 320, 150 380, 250 410
             C 340 438, 460 445, 540 430 Z"
          fill="url(#bfy-shell)"
          stroke="#69675e"
          strokeWidth="5"
          filter="url(#bfy-emboss)"
        />
        <g stroke="#726f64" strokeWidth="3.5" fill="none" opacity="0.9">
          <path d="M525 415 C 420 340, 260 220, 140 155" />
          <path d="M500 390 C 390 320, 260 260, 170 235" />
          <path d="M470 360 C 380 320, 300 305, 230 300" />
        </g>

        <text x="175" y="245" fontFamily="monospace" fontSize="22" fill={accentLeft} opacity="0.9">0111111</text>
        <text x="175" y="272" fontFamily="monospace" fontSize="22" fill={accentLeft} opacity="0.9">0111010</text>
        <text x="185" y="315" fontFamily="monospace" fontSize="22" fill={accentLeft} opacity="0.9">011111</text>
        <text x="185" y="342" fontFamily="monospace" fontSize="22" fill={accentLeft} opacity="0.9">011101</text>
        <text x="195" y="369" fontFamily="monospace" fontSize="22" fill={accentLeft} opacity="0.9">0111</text>

        <text x="330" y="300" fontFamily="monospace" fontWeight="bold" fontSize="60" fill={accentLeft}>{'<>'}</text>

        <g stroke={accentLeft} strokeWidth="3" opacity="0.9">
          <line x1="330" y1="185" x2="330" y2="225" />
          <line x1="310" y1="205" x2="350" y2="205" />
          <line x1="316" y1="191" x2="344" y2="219" />
          <line x1="344" y1="191" x2="316" y2="219" />
        </g>

        <text x="150" y="410" fontFamily="monospace" fontSize="22" fill="#3c3a35">{'{"data": ["v2.0"]}'}</text>

        <path d="M540 400 C 520 340, 480 300, 460 270" fill="none" stroke="#9b9990" strokeWidth="5" strokeLinecap="round" />
        <rect x="435" y="235" width="42" height="36" rx="6" fill="#7a1f2b" />
        <text x="456" y="260" fontFamily="monospace" fontSize="20" fill="#fff" textAnchor="middle">0</text>

        <path
          d="M540 470
             C 460 500, 320 540, 260 620
             C 210 685, 220 760, 260 810
             C 290 848, 330 855, 360 830
             C 380 855, 410 850, 420 815
             C 445 830, 470 810, 470 775
             C 500 780, 520 750, 515 710
             C 540 650, 545 550, 540 470 Z"
          fill="url(#bfy-shell)"
          stroke="#69675e"
          strokeWidth="5"
          filter="url(#bfy-emboss)"
        />
        <g stroke="#726f64" strokeWidth="3.5" fill="none" opacity="0.9">
          <path d="M520 480 C 440 540, 340 590, 290 650" />
          <path d="M510 550 C 430 590, 360 630, 320 690" />
          <path d="M495 620 C 430 650, 390 680, 360 730" />
        </g>
        <g fill={accentBody} opacity="0.9">
          <text x="290" y="565" fontFamily="monospace" fontSize="30">{'('}</text>
          <text x="420" y="540" fontFamily="monospace" fontSize="30">{','}</text>
          <text x="420" y="600" fontFamily="monospace" fontSize="30">{','}</text>
          <text x="440" y="660" fontFamily="monospace" fontSize="30">{','}</text>
        </g>
        <g stroke="#7a1f2b" strokeWidth="3" fill="none" opacity="0.85">
          <path d="M300 700 L300 730 L325 730 L325 755" />
          <circle cx="300" cy="700" r="4" fill="#7a1f2b" stroke="none" />
          <circle cx="325" cy="755" r="4" fill="#7a1f2b" stroke="none" />
        </g>
        <g stroke="#726f64" strokeWidth="3" opacity="0.8">
          <line x1="330" y1="700" x2="330" y2="720" />
          <line x1="320" y1="710" x2="340" y2="710" />
        </g>
      </g>

      {/* ══════════ RIGHT WING (upper + lower + antenna) ══════════ */}
      <g className={styles.rightWing} filter="url(#bfy-softShadow)">
        <path
          d="M560 430
             C 640 300, 800 120, 950 90
             C 1060 68, 1080 150, 1055 230
             C 1030 320, 950 380, 850 410
             C 760 438, 640 445, 560 430 Z"
          fill="url(#bfy-shell)"
          stroke="#69675e"
          strokeWidth="5"
          filter="url(#bfy-emboss)"
        />
        <g stroke="#726f64" strokeWidth="3.5" fill="none" opacity="0.9">
          <path d="M575 415 C 680 340, 840 220, 960 155" />
          <path d="M600 390 C 710 320, 840 260, 930 235" />
          <path d="M630 360 C 720 320, 800 305, 870 300" />
        </g>

        <text x="660" y="300" fontFamily="monospace" fontWeight="bold" fontSize="60" fill={accentRight}>{'<>'}</text>

        <g stroke={accentRight} strokeWidth="3" opacity="0.9">
          <line x1="770" y1="185" x2="770" y2="225" />
          <line x1="750" y1="205" x2="790" y2="205" />
          <line x1="756" y1="191" x2="784" y2="219" />
          <line x1="784" y1="191" x2="756" y2="219" />
        </g>

        {Array.from({ length: 4 }).map((_, row) =>
          Array.from({ length: 3 }).map((_, col) => (
            <circle
              key={`hex-${row}-${col}`}
              cx={880 + col * 26 + (row % 2 ? 13 : 0)}
              cy={215 + row * 22}
              r="9"
              fill={accentRight}
              opacity="0.85"
            />
          ))
        )}

        <g stroke={accentBody} strokeWidth="3" fill="none" opacity="0.85">
          <path d="M650 350 L650 385 L680 385 L680 410" />
          <circle cx="650" cy="350" r="4" fill={accentBody} stroke="none" />
          <circle cx="680" cy="410" r="4" fill={accentBody} stroke="none" />
        </g>

        <text x="640" y="410" fontFamily="monospace" fontSize="20" fill="#3c3a35">data-stream = "..",</text>
        <text x="640" y="435" fontFamily="monospace" fontSize="20" fill="#3c3a35">Butterfly.init(config);</text>

        <path d="M560 400 C 580 340, 620 300, 640 270" fill="none" stroke="#9b9990" strokeWidth="5" strokeLinecap="round" />
        <rect x="625" y="235" width="42" height="36" rx="6" fill="#7a1f2b" />
        <text x="646" y="260" fontFamily="monospace" fontSize="20" fill="#fff" textAnchor="middle">1</text>

        <path
          d="M560 470
             C 640 500, 780 540, 840 620
             C 890 685, 880 760, 840 810
             C 810 848, 770 855, 740 830
             C 720 855, 690 850, 680 815
             C 655 830, 630 810, 630 775
             C 600 780, 580 750, 585 710
             C 560 650, 555 550, 560 470 Z"
          fill="url(#bfy-shell)"
          stroke="#69675e"
          strokeWidth="5"
          filter="url(#bfy-emboss)"
        />
        <g stroke="#726f64" strokeWidth="3.5" fill="none" opacity="0.9">
          <path d="M580 480 C 660 540, 760 590, 810 650" />
          <path d="M590 550 C 670 590, 740 630, 780 690" />
          <path d="M605 620 C 670 650, 710 680, 740 730" />
        </g>
        <g fill={accentBody} opacity="0.9">
          <text x="790" y="565" fontFamily="monospace" fontSize="30">{')'}</text>
          <text x="660" y="540" fontFamily="monospace" fontSize="30">{','}</text>
          <text x="660" y="600" fontFamily="monospace" fontSize="30">{','}</text>
          <text x="640" y="660" fontFamily="monospace" fontSize="30">{','}</text>
        </g>
        <g stroke={accentBody} strokeWidth="3" fill="none" opacity="0.85">
          <path d="M780 700 L780 730 L755 730 L755 755" />
          <circle cx="780" cy="700" r="4" fill={accentBody} stroke="none" />
          <circle cx="755" cy="755" r="4" fill={accentBody} stroke="none" />
        </g>
        <g stroke="#726f64" strokeWidth="3" opacity="0.8">
          <line x1="750" y1="700" x2="750" y2="720" />
          <line x1="740" y1="710" x2="760" y2="710" />
        </g>
      </g>

      {/* ══════════ BODY (stays centered, fades during split) ══════════ */}
      <g className={styles.body} filter="url(#bfy-softShadow)">
        <path
          d="M550 400
             C 570 410, 580 440, 578 480
             C 576 540, 566 600, 558 660
             C 553 700, 548 740, 550 780
             C 552 810, 548 840, 550 870
             L 550 870
             C 552 840, 548 810, 550 780
             C 552 740, 547 700, 542 660
             C 534 600, 524 540, 522 480
             C 520 440, 530 410, 550 400 Z"
          fill="#e6e4dc"
          stroke="#8c8a84"
          strokeWidth="3"
        />
        <g stroke="#726f64" strokeWidth="2.5" opacity="0.7">
          <line x1="530" y1="450" x2="570" y2="450" />
          <line x1="528" y1="510" x2="572" y2="510" />
          <line x1="527" y1="570" x2="573" y2="570" />
        </g>
      </g>
    </svg>
  );
}
