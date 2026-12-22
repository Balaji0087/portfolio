export default function Avatar() {
  return (
    <svg className="avatar" viewBox="0 0 300 380" aria-label="Illustration of a developer with glasses holding a laptop" role="img">
      <defs>
        <linearGradient id="skin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f8d2b2"/><stop offset="1" stopColor="#eab48f"/></linearGradient>
        <linearGradient id="hoodie" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff"/><stop offset="1" stopColor="#d9d3ea"/></linearGradient>
        <linearGradient id="hair" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a2c1c"/><stop offset="1" stopColor="#2a170d"/></linearGradient>
        <linearGradient id="laptop" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3b3f4a"/><stop offset="1" stopColor="#22252c"/></linearGradient>
        <radialGradient id="shade" cx=".5" cy=".3" r=".7"><stop offset="0" stopColor="#000" stopOpacity="0"/><stop offset="1" stopColor="#000" stopOpacity=".12"/></radialGradient>
      </defs>

      <g className="av-body">
        {/* hoodie */}
        <path d="M38 380 C42 305 78 262 150 258 C222 262 258 305 262 380 Z" fill="url(#hoodie)"/>
        <path d="M38 380 C42 305 78 262 150 258 C222 262 258 305 262 380 Z" fill="url(#shade)"/>
        {/* hood collar */}
        <path d="M98 268 C112 300 188 300 202 268 C190 262 172 258 150 258 C128 258 110 262 98 268 Z" fill="#e4def2"/>
        {/* t-shirt */}
        <path d="M122 272 C130 300 170 300 178 272 L172 380 H128 Z" fill="#5fbf8f"/>
        <path d="M122 272 C130 296 170 296 178 272" fill="none" stroke="#4aa478" strokeWidth="3"/>
        {/* backpack straps */}
        <path d="M84 290 C94 320 98 350 96 380 H118 C118 345 112 310 104 282 Z" fill="#2bb3c8"/>
        <path d="M216 290 C206 320 202 350 204 380 H182 C182 345 188 310 196 282 Z" fill="#2bb3c8"/>
        <rect x="98" y="330" width="16" height="10" rx="2" fill="#f5c542"/>
        <rect x="186" y="330" width="16" height="10" rx="2" fill="#f5c542"/>
        {/* hoodie strings */}
        <path d="M136 288 V318" stroke="#bdb5d6" strokeWidth="3" strokeLinecap="round"/>
        <path d="M164 288 V318" stroke="#bdb5d6" strokeWidth="3" strokeLinecap="round"/>
      </g>

      {/* neck */}
      <path d="M134 222 H166 V262 C158 270 142 270 134 262 Z" fill="#e3a982"/>

      <g className="av-head">
        {/* ears */}
        <ellipse cx="96" cy="178" rx="11" ry="16" fill="#eab48f"/>
        <ellipse cx="204" cy="178" rx="11" ry="16" fill="#eab48f"/>
        {/* face */}
        <path d="M98 160 C98 112 122 92 150 92 C178 92 202 112 202 160 C202 206 180 236 150 236 C120 236 98 206 98 160 Z" fill="url(#skin)"/>
        {/* hair */}
        <path d="M94 160 C88 118 104 82 132 74 C128 64 140 56 152 64 C160 52 178 56 180 68 C196 64 210 80 204 96 C216 108 212 136 206 156 C200 136 194 124 184 116 C176 126 160 128 146 122 C136 132 118 130 112 120 C104 130 100 144 94 160 Z" fill="url(#hair)"/>
        <path d="M132 74 C138 84 150 86 160 80 M170 70 C178 78 190 82 198 80" stroke="#5e3a26" strokeWidth="3" fill="none" strokeLinecap="round"/>
        {/* eyebrows */}
        <path d="M114 148 C122 142 134 142 140 146" stroke="#2a170d" strokeWidth="5" strokeLinecap="round" fill="none"/>
        <path d="M160 146 C166 142 178 142 186 148" stroke="#2a170d" strokeWidth="5" strokeLinecap="round" fill="none"/>
        {/* eyes */}
        <g className="av-eyes">
          <ellipse cx="127" cy="166" rx="5.5" ry="6.5" fill="#1d1f20"/>
          <ellipse cx="173" cy="166" rx="5.5" ry="6.5" fill="#1d1f20"/>
          <circle cx="129" cy="164" r="1.8" fill="#fff"/>
          <circle cx="175" cy="164" r="1.8" fill="#fff"/>
        </g>
        {/* glasses */}
        <rect x="108" y="150" width="38" height="31" rx="11" fill="rgba(255,255,255,.12)" stroke="#1d1f20" strokeWidth="4.5"/>
        <rect x="154" y="150" width="38" height="31" rx="11" fill="rgba(255,255,255,.12)" stroke="#1d1f20" strokeWidth="4.5"/>
        <path d="M146 162 C148 158 152 158 154 162" stroke="#1d1f20" strokeWidth="4" fill="none"/>
        <path d="M108 160 L98 156 M192 160 L202 156" stroke="#1d1f20" strokeWidth="4" strokeLinecap="round"/>
        {/* nose, cheeks, smile */}
        <path d="M150 176 C147 188 146 192 152 194" stroke="#d29672" strokeWidth="3" fill="none" strokeLinecap="round"/>
        <ellipse cx="116" cy="196" rx="9" ry="5" fill="#f19c8c" opacity=".45"/>
        <ellipse cx="184" cy="196" rx="9" ry="5" fill="#f19c8c" opacity=".45"/>
        <path d="M132 206 C142 218 160 218 170 206" stroke="#9c4a3a" strokeWidth="4" fill="#fff" strokeLinecap="round" strokeLinejoin="round"/>
      </g>

      {/* laptop held in front */}
      <g className="av-laptop">
        <rect x="92" y="300" width="118" height="80" rx="9" fill="url(#laptop)" transform="rotate(-6 151 340)"/>
        <g transform="rotate(-6 151 340)">
          <circle cx="151" cy="338" r="17" fill="#5c45fd" opacity=".25"/>
          <text x="151" y="344" textAnchor="middle" fontFamily="monospace" fontWeight="700" fontSize="18" fill="#b8aaff">&lt;/&gt;</text>
        </g>
        {/* hands */}
        <ellipse cx="92" cy="338" rx="14" ry="17" fill="#eab48f"/>
        <ellipse cx="210" cy="326" rx="14" ry="17" fill="#eab48f"/>
        <path d="M84 330 h10 M84 338 h11 M85 346 h9" stroke="#d29672" strokeWidth="2" strokeLinecap="round"/>
        <path d="M217 318 h-10 M217 326 h-11 M216 334 h-9" stroke="#d29672" strokeWidth="2" strokeLinecap="round"/>
      </g>
    </svg>
  );
}
