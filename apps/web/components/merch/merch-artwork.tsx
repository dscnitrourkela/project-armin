import type { GarmentKind } from "./merch-data";

type Props = {
  kind: GarmentKind;
  color: string;
  accent?: string;
  className?: string;
};

/**
 * Clean, high-contrast folk-inspired garment illustrations that dynamically
 * reflect the selected color swatch on both spiral cards and the buy dialog.
 */
export function GarmentArtwork({
  kind,
  color,
  accent = "#f2b632",
  className = "",
}: Props) {
  return (
    <svg
      viewBox="0 0 220 220"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      {/* Subtle golden halo medallion behind every garment */}
      <circle cx="110" cy="112" r="78" fill={accent} opacity="0.16" />
      <circle
        cx="110"
        cy="112"
        r="72"
        stroke={accent}
        strokeWidth="1.5"
        strokeDasharray="4 6"
        opacity="0.55"
      />

      {kind === "tshirt" && (
        <g>
          <path
            d="M78 44 L44 58 L26 96 L56 110 L66 86 V182 H154 V86 L164 110 L194 96 L176 58 L142 44 C135 58 123 64 110 64 C97 64 85 58 78 44 Z"
            fill={color}
            stroke="#1e0b0d"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          {/* Collar rib */}
          <path
            d="M78 44 C86 64 134 64 142 44"
            stroke={accent}
            strokeWidth="4"
            strokeLinecap="round"
          />
          {/* Sleeve hems */}
          <path d="M31 88 L59 101" stroke={accent} strokeWidth="2.5" opacity="0.85" />
          <path d="M189 88 L161 101" stroke={accent} strokeWidth="2.5" opacity="0.85" />
          {/* Chest lotus motif */}
          <path
            d="M110 92 C101 106 101 120 110 130 C119 120 119 106 110 92 Z"
            fill={accent}
          />
          <path
            d="M110 130 C96 126 88 116 86 104 C98 106 106 118 110 130 Z"
            fill={accent}
            opacity="0.82"
          />
          <path
            d="M110 130 C124 126 132 116 134 104 C122 106 114 118 110 130 Z"
            fill={accent}
            opacity="0.82"
          />
          <text
            x="110"
            y="148"
            textAnchor="middle"
            fill={accent}
            fontSize="12"
            fontWeight="800"
            letterSpacing="2"
          >
            NU ’27
          </text>
        </g>
      )}

      {kind === "oversized" && (
        <g>
          <path
            d="M76 42 L34 56 L18 106 L54 118 L64 92 V186 H156 V92 L166 118 L202 106 L186 56 L144 42 C137 56 125 62 110 62 C95 62 83 56 76 42 Z"
            fill={color}
            stroke="#1e0b0d"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          {/* Thick drop-shoulder collar & seams */}
          <path d="M76 42 C85 62 135 62 144 42" stroke={accent} strokeWidth="6" strokeLinecap="round" />
          <path d="M64 92 L58 60" stroke="#000" strokeOpacity="0.22" strokeWidth="2.5" />
          <path d="M156 92 L162 60" stroke="#000" strokeOpacity="0.22" strokeWidth="2.5" />
          {/* Bold diamond crest */}
          <polygon
            points="110,88 134,114 110,140 86,114"
            stroke={accent}
            strokeWidth="3.5"
            fill="none"
          />
          <circle cx="110" cy="114" r="9" fill={accent} />
          <text
            x="110"
            y="162"
            textAnchor="middle"
            fill={accent}
            fontSize="11"
            fontWeight="800"
            letterSpacing="2.2"
          >
            NITRUTSAV
          </text>
        </g>
      )}

      {kind === "hoodie" && (
        <g>
          {/* Hood */}
          <path
            d="M74 52 C74 28 90 18 110 18 C130 18 146 28 146 52"
            fill={color}
            stroke="#1e0b0d"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          <path
            d="M84 52 C84 36 96 28 110 28 C124 28 136 36 136 52"
            fill="#160608"
            opacity="0.32"
          />
          {/* Body + long sleeves */}
          <path
            d="M72 48 L36 68 L22 144 L48 150 L62 96 V186 H158 V96 L172 150 L198 144 L184 68 L148 48 C138 66 82 66 72 48 Z"
            fill={color}
            stroke="#1e0b0d"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          {/* Cuffs & hem rib */}
          <rect x="62" y="172" width="96" height="14" rx="3" fill="#000" opacity="0.22" />
          <path d="M23 134 L50 140" stroke={accent} strokeWidth="3" opacity="0.85" />
          <path d="M197 134 L170 140" stroke={accent} strokeWidth="3" opacity="0.85" />
          {/* Drawstrings */}
          <line x1="99" y1="60" x2="99" y2="96" stroke={accent} strokeWidth="3" strokeLinecap="round" />
          <line x1="121" y1="60" x2="121" y2="96" stroke={accent} strokeWidth="3" strokeLinecap="round" />
          <circle cx="99" cy="98" r="3" fill={accent} />
          <circle cx="121" cy="98" r="3" fill={accent} />
          {/* Kangaroo pocket */}
          <path
            d="M78 134 H142 L150 166 H70 Z"
            stroke="#1e0b0d"
            strokeOpacity="0.45"
            strokeWidth="3"
            fill="#000"
            fillOpacity="0.14"
            strokeLinejoin="round"
          />
          <text
            x="110"
            y="118"
            textAnchor="middle"
            fill={accent}
            fontSize="12"
            fontWeight="800"
            letterSpacing="2"
          >
            NU ’27
          </text>
        </g>
      )}

      {kind === "zipper" && (
        <g>
          {/* Hood */}
          <path
            d="M74 52 C74 28 90 18 110 18 C130 18 146 28 146 52"
            fill={color}
            stroke="#1e0b0d"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          <path
            d="M86 52 C86 36 96 28 110 28 C124 28 134 36 134 52"
            fill="#160608"
            opacity="0.34"
          />
          {/* Body + long sleeves */}
          <path
            d="M72 48 L36 68 L22 144 L48 150 L62 96 V186 H158 V96 L172 150 L198 144 L184 68 L148 48 C138 66 82 66 72 48 Z"
            fill={color}
            stroke="#1e0b0d"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          {/* Full metallic zipper seam + teeth */}
          <line x1="110" y1="60" x2="110" y2="186" stroke="#1e0b0d" strokeWidth="6" />
          <line
            x1="110"
            y1="62"
            x2="110"
            y2="184"
            stroke={accent}
            strokeWidth="3"
            strokeDasharray="3 3"
          />
          {/* Zipper puller */}
          <rect x="106" y="76" width="8" height="14" rx="2" fill={accent} stroke="#1e0b0d" strokeWidth="1.5" />
          {/* Split pockets */}
          <path d="M74 138 H101 V166 H70 Z" fill="#000" fillOpacity="0.16" stroke="#1e0b0d" strokeOpacity="0.4" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M119 138 H146 L150 166 H119 Z" fill="#000" fillOpacity="0.16" stroke="#1e0b0d" strokeOpacity="0.4" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Sleeve bands */}
          <path d="M23 134 L50 140" stroke={accent} strokeWidth="3.5" />
          <path d="M197 134 L170 140" stroke={accent} strokeWidth="3.5" />
          {/* Chest crest */}
          <circle cx="132" cy="106" r="10" fill={accent} />
          <circle cx="132" cy="106" r="5" fill={color} />
          {/* Rib hem */}
          <rect x="62" y="172" width="45" height="14" rx="2" fill="#000" opacity="0.22" />
          <rect x="113" y="172" width="45" height="14" rx="2" fill="#000" opacity="0.22" />
        </g>
      )}

      {kind === "sweatshirt" && (
        <g>
          <path
            d="M76 46 L36 66 L22 142 L48 148 L62 94 V184 H158 V94 L172 148 L198 142 L184 66 L144 46 C136 62 84 62 76 46 Z"
            fill={color}
            stroke="#1e0b0d"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          <path d="M76 46 C86 64 134 64 144 46" stroke={accent} strokeWidth="6" strokeLinecap="round" />
          <rect x="62" y="170" width="96" height="14" rx="3" fill={accent} opacity="0.28" />
          <path d="M23 132 L50 138" stroke={accent} strokeWidth="4.5" />
          <path d="M197 132 L170 138" stroke={accent} strokeWidth="4.5" />
          <text
            x="110"
            y="108"
            textAnchor="middle"
            fill={accent}
            fontSize="14"
            fontWeight="800"
            letterSpacing="1.8"
          >
            NITR
          </text>
          <text
            x="110"
            y="128"
            textAnchor="middle"
            fill={accent}
            fontSize="13"
            fontWeight="800"
            letterSpacing="1.6"
          >
            UTSAV ’27
          </text>
          <line x1="78" y1="138" x2="142" y2="138" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
        </g>
      )}

      {kind === "tote" && (
        <g>
          {/* Straps */}
          <path
            d="M84 82 C84 30 136 30 136 82"
            stroke={color}
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M84 82 C84 30 136 30 136 82"
            stroke="#1e0b0d"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M84 82 C84 30 136 30 136 82"
            stroke={accent}
            strokeWidth="2"
            strokeDasharray="4 4"
            strokeLinecap="round"
          />
          {/* Bag body */}
          <path
            d="M52 80 H168 L178 186 H42 Z"
            fill={color}
            stroke="#1e0b0d"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          <rect x="64" y="102" width="92" height="64" rx="8" stroke={accent} strokeWidth="2.5" fill="none" />
          <path
            d="M110 112 C102 124 102 136 110 144 C118 136 118 124 110 112 Z"
            fill={accent}
          />
          <text
            x="110"
            y="158"
            textAnchor="middle"
            fill={accent}
            fontSize="11"
            fontWeight="800"
            letterSpacing="1.8"
          >
            NU ’27
          </text>
        </g>
      )}
    </svg>
  );
}
