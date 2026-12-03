const PALETTES = {
  blush: {
    bg: 'from-blush-50 via-cream-50 to-peach-50',
    primary: '#DF7E9E',
    secondary: '#F5CCD8',
    accent: '#C95C82',
    leaf: '#8FA88B',
  },
  lavender: {
    bg: 'from-lavender-50 via-cream-50 to-blush-50',
    primary: '#B19CD9',
    secondary: '#E2D9F3',
    accent: '#886FB8',
    leaf: '#8FA88B',
  },
  peach: {
    bg: 'from-peach-50 via-cream-50 to-beige-100',
    primary: '#F3A683',
    secondary: '#FDE4D8',
    accent: '#D97B59',
    leaf: '#8FA88B',
  },
  cream: {
    bg: 'from-cream-100 via-cream-50 to-beige-100',
    primary: '#E6B8A2',
    secondary: '#F5EFE6',
    accent: '#C98A70',
    leaf: '#8FA88B',
  },
  beige: {
    bg: 'from-beige-100 via-cream-50 to-peach-50',
    primary: '#D4B89E',
    secondary: '#EFE4D6',
    accent: '#A9876B',
    leaf: '#8FA88B',
  },
}

export default function ProductArtwork({ image, alt = 'TUSHNIA Handmade Creation', className = '' }) {
  if (typeof image === 'string' && (image.startsWith('http') || image.startsWith('/'))) {
    return (
      <img
        src={image}
        alt={alt}
        className={`h-full w-full object-cover ${className}`}
        loading="lazy"
      />
    )
  }

  const motif = image?.motif || 'tulip'
  const palette = PALETTES[image?.palette || 'blush'] || PALETTES.blush

  return (
    <div
      className={`relative flex h-full w-full items-center justify-center bg-gradient-to-br ${palette.bg} ${className}`}
      role="img"
      aria-label={alt}
    >
      <svg
        viewBox="0 0 240 240"
        className="h-4/5 w-4/5 drop-shadow-sm transition-transform duration-500 group-hover:scale-105"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="120" cy="120" r="88" fill={palette.secondary} fillOpacity="0.45" />

        {motif === 'tulip' && (
          <g>
            <path d="M120 198 C120 160, 120 130, 120 100" stroke={palette.leaf} strokeWidth="5" strokeLinecap="round" />
            <path d="M120 165 C98 155, 92 135, 102 125 C112 132, 118 148, 120 165 Z" fill={palette.leaf} fillOpacity="0.85" />
            <path d="M120 155 C142 145, 148 125, 138 115 C128 122, 122 138, 120 155 Z" fill={palette.leaf} fillOpacity="0.7" />
            <path d="M95 88 C95 112, 145 112, 145 88 C145 68, 132 56, 120 68 C108 56, 95 68, 95 88 Z" fill={palette.primary} />
            <path d="M108 86 C108 106, 132 106, 132 86 C132 68, 125 58, 120 52 C115 58, 108 68, 108 86 Z" fill={palette.accent} fillOpacity="0.8" />
          </g>
        )}

        {motif === 'bouquet' && (
          <g>
            <path d="M84 115 L120 195 L156 115 Z" fill="#EFE4D6" stroke="#D8C8B4" strokeWidth="2.5" />
            <path d="M98 152 Q120 162 142 152" stroke={palette.accent} strokeWidth="4" strokeLinecap="round" />
            <circle cx="100" cy="96" r="18" fill={palette.primary} />
            <circle cx="140" cy="96" r="18" fill={palette.secondary} stroke={palette.primary} strokeWidth="2" />
            <circle cx="120" cy="78" r="21" fill={palette.accent} fillOpacity="0.88" />
            <circle cx="120" cy="108" r="16" fill={palette.primary} fillOpacity="0.9" />
            <circle cx="120" cy="78" r="7" fill="#FFFDF9" fillOpacity="0.7" />
          </g>
        )}

        {motif === 'arrangement' && (
          <g>
            <rect x="88" y="138" width="64" height="54" rx="14" fill="#EAE0D2" stroke="#D8C8B4" strokeWidth="2.5" />
            <path d="M120 138 L120 96 M106 138 L94 104 M134 138 L146 104" stroke={palette.leaf} strokeWidth="4" strokeLinecap="round" />
            <circle cx="94" cy="98" r="15" fill={palette.primary} />
            <circle cx="146" cy="98" r="15" fill={palette.secondary} stroke={palette.primary} strokeWidth="2" />
            <circle cx="120" cy="84" r="20" fill={palette.accent} />
            <circle cx="120" cy="84" r="6" fill="#FFFDF9" />
          </g>
        )}

        {motif === 'brooch' && (
          <g>
            <circle cx="120" cy="115" r="42" fill={palette.secondary} stroke={palette.primary} strokeWidth="3" />
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <ellipse
                key={deg}
                cx="120"
                cy="88"
                rx="13"
                ry="22"
                fill={palette.primary}
                fillOpacity="0.85"
                transform={`rotate(${deg} 120 115)`}
              />
            ))}
            <circle cx="120" cy="115" r="13" fill="#FFFDF9" stroke={palette.accent} strokeWidth="2.5" />
            <circle cx="120" cy="115" r="5" fill={palette.accent} />
          </g>
        )}

        {motif === 'hair' && (
          <g>
            <rect x="64" y="112" width="112" height="14" rx="7" fill="#D8C8B4" />
            <circle cx="96" cy="115" r="19" fill={palette.primary} />
            <circle cx="126" cy="108" r="22" fill={palette.accent} fillOpacity="0.85" />
            <circle cx="152" cy="117" r="16" fill={palette.secondary} stroke={palette.primary} strokeWidth="2" />
            <circle cx="126" cy="108" r="6" fill="#FFFDF9" />
          </g>
        )}

        {motif === 'gift' && (
          <g>
            <rect x="74" y="108" width="92" height="76" rx="10" fill={palette.secondary} stroke={palette.primary} strokeWidth="2.5" />
            <rect x="68" y="92" width="104" height="22" rx="6" fill={palette.primary} />
            <rect x="113" y="92" width="14" height="92" fill={palette.accent} fillOpacity="0.85" />
            <path d="M120 92 C102 68, 86 78, 98 92 C106 92, 114 92, 120 92 Z" fill={palette.accent} />
            <path d="M120 92 C138 68, 154 78, 142 92 C134 92, 126 92, 120 92 Z" fill={palette.accent} />
          </g>
        )}

        {motif === 'decor' && (
          <g>
            <circle cx="120" cy="118" r="56" stroke="#CBB69D" strokeWidth="6" fill="none" />
            <circle cx="82" cy="154" r="14" fill={palette.primary} />
            <circle cx="104" cy="168" r="16" fill={palette.accent} fillOpacity="0.88" />
            <circle cx="128" cy="171" r="13" fill={palette.secondary} stroke={palette.primary} strokeWidth="2" />
            <path d="M72 138 Q68 122 80 116" stroke={palette.leaf} strokeWidth="4" strokeLinecap="round" />
            <path d="M144 166 Q158 158 158 144" stroke={palette.leaf} strokeWidth="4" strokeLinecap="round" />
          </g>
        )}
      </svg>
    </div>
  )
}
