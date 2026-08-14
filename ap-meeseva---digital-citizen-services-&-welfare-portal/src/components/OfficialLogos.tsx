import React from 'react';

/**
 * Official Andhra Pradesh Government State Emblem SVG
 * Features:
 * - Circular sunburst halo with 24 radiant rays
 * - Official Telugu Inscription: 'ఆంధ్ర ప్రదేశ్ ప్రభుత్వం' (Government of Andhra Pradesh)
 * - Official English Inscription: 'GOVERNMENT OF ANDHRA PRADESH'
 * - The sacred Amaravati Purna Kumbham / Purna Ghatam with mango leaves and coconut
 * - The Lion Capital of Ashoka with 4 lions & Dharma Chakra
 * - Satyameva Jayate (సత్యమేవ జయతే) at the base
 */
export const APGovEmblem: React.FC<{
  size?: number | string;
  className?: string;
  variant?: 'color' | 'gold' | 'white' | 'dark';
}> = ({ size = 48, className = '', variant = 'color' }) => {
  const isGold = variant === 'gold';
  const isWhite = variant === 'white';
  const isDark = variant === 'dark';

  const primaryColor = isWhite ? '#FFFFFF' : isGold ? '#D97706' : isDark ? '#064E3B' : '#047857';
  const goldColor = isWhite ? '#FFFFFF' : isGold ? '#F59E0B' : isDark ? '#B45309' : '#F59E0B';
  const darkGreen = isWhite ? '#E2E8F0' : isGold ? '#92400E' : isDark ? '#022C22' : '#065F46';
  const accentRed = isWhite ? '#FFFFFF' : isGold ? '#B45309' : isDark ? '#991B1B' : '#DC2626';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 160 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 select-none ${className}`}
      aria-label="Government of Andhra Pradesh Official State Emblem"
    >
      {/* Outer 24-Ray Sunburst Radiance */}
      <circle cx="80" cy="80" r="77" fill={goldColor} opacity="0.15" />
      <g stroke={goldColor} strokeWidth="2.5" strokeLinecap="round">
        {Array.from({ length: 24 }).map((_, i) => {
          const angle = (i * 360) / 24;
          const rad = (angle * Math.PI) / 180;
          const x1 = 80 + Math.cos(rad) * 72;
          const y1 = 80 + Math.sin(rad) * 72;
          const x2 = 80 + Math.cos(rad) * 78;
          const y2 = 80 + Math.sin(rad) * 78;
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />;
        })}
      </g>

      {/* Outer Concentric Ornamental Rings */}
      <circle cx="80" cy="80" r="72" stroke={darkGreen} strokeWidth="3" fill="#FFFFFF" />
      <circle cx="80" cy="80" r="69" stroke={goldColor} strokeWidth="1.5" />
      <circle cx="80" cy="80" r="51" stroke={darkGreen} strokeWidth="2" fill="#F0FDF4" />

      {/* Decorative Outer Beaded Border (Purna Kumbham Ring) */}
      <g fill={goldColor}>
        {Array.from({ length: 36 }).map((_, i) => {
          const angle = (i * 360) / 36;
          const rad = (angle * Math.PI) / 180;
          const cx = 80 + Math.cos(rad) * 53;
          const cy = 80 + Math.sin(rad) * 53;
          return <circle key={i} cx={cx} cy={cy} r="1.2" />;
        })}
      </g>

      {/* Circular Inscription Text Path - Top (Telugu: ఆంధ్ర ప్రదేశ్ ప్రభుత్వం) */}
      <path
        id="ap-text-top"
        d="M 24 80 A 56 56 0 0 1 136 80"
        fill="none"
      />
      <text fill={darkGreen} fontSize="8" fontWeight="900" letterSpacing="0.05em">
        <textPath href="#ap-text-top" startOffset="50%" textAnchor="middle">
          ఆంధ్ర ప్రదేశ్ ప్రభుత్వం
        </textPath>
      </text>

      {/* Circular Inscription Text Path - Bottom (English: GOVERNMENT OF ANDHRA PRADESH) */}
      <path
        id="ap-text-bottom"
        d="M 136 80 A 56 56 0 0 1 24 80"
        fill="none"
      />
      <text fill={darkGreen} fontSize="6" fontWeight="800" letterSpacing="0.08em">
        <textPath href="#ap-text-bottom" startOffset="50%" textAnchor="middle">
          GOVT. OF ANDHRA PRADESH
        </textPath>
      </text>

      {/* Center Background Emblem Aura */}
      <circle cx="80" cy="80" r="44" fill={isWhite ? 'transparent' : '#DCFCE7'} />

      {/* Amaravati Purna Kumbham (The Sacred Vase / Purna Ghatam) */}
      {/* Base Pedestal */}
      <path
        d="M 62 108 L 98 108 L 95 113 L 65 113 Z"
        fill={goldColor}
        stroke={darkGreen}
        strokeWidth="1.2"
      />
      {/* Vase Body */}
      <path
        d="M 64 92 C 58 98 58 106 63 108 L 97 108 C 102 106 102 98 96 92 C 93 88 87 87 80 87 C 73 87 67 88 64 92 Z"
        fill={goldColor}
        stroke={darkGreen}
        strokeWidth="1.5"
      />
      {/* Vase Ornamental Girdle / Garland */}
      <path
        d="M 62 98 C 70 102 90 102 98 98"
        stroke={accentRed}
        strokeWidth="1.8"
        fill="none"
      />
      <circle cx="80" cy="99" r="2.2" fill={accentRed} />
      <circle cx="72" cy="98.5" r="1.5" fill={primaryColor} />
      <circle cx="88" cy="98.5" r="1.5" fill={primaryColor} />

      {/* Sacred Mango Foliage (Amra Pallava) */}
      <path
        d="M 80 87 C 74 80 66 78 58 83 C 65 89 72 88 78 88 Z"
        fill={primaryColor}
        stroke={darkGreen}
        strokeWidth="1"
      />
      <path
        d="M 80 87 C 86 80 94 78 102 83 C 95 89 88 88 82 88 Z"
        fill={primaryColor}
        stroke={darkGreen}
        strokeWidth="1"
      />
      <path
        d="M 80 87 C 75 75 70 70 65 74 C 71 80 76 83 79 87 Z"
        fill={darkGreen}
        stroke={goldColor}
        strokeWidth="0.8"
      />
      <path
        d="M 80 87 C 85 75 90 70 95 74 C 89 80 84 83 81 87 Z"
        fill={darkGreen}
        stroke={goldColor}
        strokeWidth="0.8"
      />

      {/* Central Sacred Coconut on Top of Vase */}
      <ellipse cx="80" cy="83" rx="7" ry="9" fill="#92400E" stroke={goldColor} strokeWidth="1" />

      {/* The Lion Capital of Ashoka atop the Abacus */}
      {/* Lion Capital Abacus Base with Ashoka Chakra */}
      <rect x="66" y="65" width="28" height="5" rx="1.5" fill={goldColor} stroke={darkGreen} strokeWidth="1" />
      <circle cx="80" cy="67.5" r="2.2" fill={primaryColor} stroke="#FFFFFF" strokeWidth="0.5" />
      {/* Lion Statues (Stylized Ashoka Lions facing forward, left & right) */}
      {/* Center Lion */}
      <path
        d="M 76 50 C 76 46 84 46 84 50 C 86 54 85 64 85 65 L 75 65 C 75 64 74 54 76 50 Z"
        fill={goldColor}
        stroke={darkGreen}
        strokeWidth="1.2"
      />
      {/* Center Lion Mane & Crown */}
      <circle cx="78" cy="51" r="1.2" fill={darkGreen} />
      <circle cx="82" cy="51" r="1.2" fill={darkGreen} />
      <path d="M 79 54 L 81 54 L 80 56 Z" fill={accentRed} />
      <path d="M 77 47 C 80 44 80 44 83 47" stroke={darkGreen} strokeWidth="1.2" fill="none" />

      {/* Left Lion Profile */}
      <path
        d="M 70 54 C 67 52 68 49 71 50 C 73 52 74 58 74 65 L 70 65 C 69 60 69 56 70 54 Z"
        fill={goldColor}
        stroke={darkGreen}
        strokeWidth="1"
      />
      {/* Right Lion Profile */}
      <path
        d="M 90 54 C 93 52 92 49 89 50 C 87 52 86 58 86 65 L 90 65 C 91 60 91 56 90 54 Z"
        fill={goldColor}
        stroke={darkGreen}
        strokeWidth="1"
      />

      {/* Slogan Base Banner: Satyameva Jayate (సత్యమేవ జయతే) */}
      <path
        d="M 54 122 L 106 122 L 102 129 L 58 129 Z"
        fill={primaryColor}
        stroke={darkGreen}
        strokeWidth="1"
      />
      <text
        x="80"
        y="127.5"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="5.2"
        fontWeight="bold"
        letterSpacing="0.04em"
      >
        సత్యమేవ జయతే
      </text>
    </svg>
  );
};

/**
 * Official MeeSeva Logo SVG (Exact Andhra Pradesh Government Official Brand)
 * Features matching the authentic AP MeeSeva Emblem:
 * 1. Top-Left Saffron/Orange Happy Citizen Avatar with Cheerful Smiling Face
 * 2. Top-Center Official Government of Andhra Pradesh State Emblem (Ashoka Lions & Purna Kumbham)
 * 3. Dynamic Dual-Colored Orbital Ring:
 *    - Saffron/Orange top-right arc representing digital dawn and citizen empowerment
 *    - Emerald Green bottom-left arc representing inclusive public service delivery
 * 4. Iconic Telugu Typography in Emerald Green: "మీ సేవ" (Mee Seva)
 * 5. Official Telugu Tagline in Saffron/Orange: "సులభంగా, వేగంగా" (Easily, Quickly)
 */
export const MeeSevaOfficialLogo: React.FC<{
  height?: number | string;
  width?: number | string;
  className?: string;
  showTagline?: boolean;
  variant?: 'light' | 'dark' | 'transparent';
}> = ({ height = 54, width, className = '', showTagline = true, variant = 'light' }) => {
  const isDark = variant === 'dark';

  return (
    <svg
      width={width || (typeof height === 'number' ? height * (320 / 270) : undefined)}
      height={height}
      viewBox="0 0 320 270"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 select-none overflow-visible ${className}`}
      aria-label="మీ సేవ - ఆంధ్రప్రదేశ్ ప్రభుత్వం (MeeSeva Official Logo - Govt of AP)"
    >
      <defs>
        {/* Soft shadow for typography */}
        <filter id="ms-text-shadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="1" dy="2" stdDeviation="1.5" floodColor="#064E3B" floodOpacity="0.3" />
        </filter>
        <filter id="ms-avatar-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#000000" floodOpacity="0.25" />
        </filter>
      </defs>

      {/* 1. DYNAMIC DUAL-COLORED ORBITAL RING */}
      {/* Top-Right Saffron Arc */}
      <path
        d="M 164 66 C 240 68 306 102 306 150 C 306 178 285 204 266 222 L 266 186 C 280 174 290 158 290 146 C 290 114 235 84 164 82 Z"
        fill="#F37023"
      />

      {/* Bottom-Left Emerald Green Arc */}
      <path
        d="M 54 86 C 20 120 10 168 40 206 C 72 246 142 262 214 250 C 245 244 266 232 266 222 L 266 186 C 245 198 220 208 194 212 C 138 220 84 206 58 174 C 40 152 46 118 68 96 Z"
        fill="#009A44"
      />

      {/* 2. TOP-LEFT SMILING CITIZEN AVATAR */}
      <g filter="url(#ms-avatar-shadow)">
        {/* Orange Circular Head */}
        <circle cx="68" cy="74" r="19" fill="#F37023" stroke="#FFFFFF" strokeWidth="2.5" />
        {/* Left Eye */}
        <ellipse cx="62" cy="68" rx="2.5" ry="3.2" fill="#1E293B" />
        {/* Right Eye */}
        <ellipse cx="74" cy="68" rx="2.5" ry="3.2" fill="#1E293B" />
        {/* Happy White Smile */}
        <path
          d="M 59 76 C 61 84 75 84 77 76 Z"
          fill="#FFFFFF"
          stroke="#1E293B"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </g>

      {/* 3. TOP-CENTER OFFICIAL AP GOVERNMENT STATE EMBLEM */}
      <g transform="translate(95, 10)">
        {/* Circular Outer Green Border */}
        <circle cx="34" cy="34" r="32" fill="#FFFFFF" stroke="#009A44" strokeWidth="2.5" />
        <circle cx="34" cy="34" r="30" fill="none" stroke="#D97706" strokeWidth="1" strokeDasharray="1.5 1.5" />
        <circle cx="34" cy="34" r="22" fill="#F0FDF4" stroke="#009A44" strokeWidth="1.2" />

        {/* Circular Inscription text around AP emblem */}
        <path id="emblem-text-path-top" d="M 12 34 A 22 22 0 0 1 56 34" fill="none" />
        <text fill="#009A44" fontSize="3.8" fontWeight="bold" letterSpacing="0.02em">
          <textPath href="#emblem-text-path-top" startOffset="50%" textAnchor="middle">
            GOVT OF ANDHRA PRADESH
          </textPath>
        </text>

        <path id="emblem-text-path-bottom" d="M 56 34 A 22 22 0 0 1 12 34" fill="none" />
        <text fill="#009A44" fontSize="3.4" fontWeight="bold">
          <textPath href="#emblem-text-path-bottom" startOffset="50%" textAnchor="middle">
            ఆంధ్ర ప్రదేశ్ ప్రభుత్వం
          </textPath>
        </text>

        {/* Purna Kumbham Base in Center */}
        {/* Pedestal */}
        <rect x="26" y="44" width="16" height="3" rx="0.5" fill="#D97706" stroke="#009A44" strokeWidth="0.6" />
        {/* Pot */}
        <path
          d="M 27 38 C 24 41 24 44 26 45 L 42 45 C 44 44 44 41 41 38 C 39 36 36 36 34 36 C 32 36 29 36 27 38 Z"
          fill="#D97706"
          stroke="#009A44"
          strokeWidth="0.8"
        />
        {/* Garland */}
        <path d="M 26 41 C 30 43 38 43 42 41" stroke="#DC2626" strokeWidth="0.9" fill="none" />

        {/* Ashoka Lion Capital (Rising above Kumbham in Saffron/Gold) */}
        {/* Center Lion */}
        <path
          d="M 32 23 C 32 20 36 20 36 23 C 37 25 37 32 37 33 L 31 33 C 31 32 31 25 32 23 Z"
          fill="#EA580C"
          stroke="#009A44"
          strokeWidth="0.6"
        />
        {/* Left Lion Profile */}
        <path
          d="M 29 25 C 27 24 28 22 29 23 C 31 24 31 28 31 33 L 28 33 C 28 30 28 27 29 25 Z"
          fill="#EA580C"
          stroke="#009A44"
          strokeWidth="0.5"
        />
        {/* Right Lion Profile */}
        <path
          d="M 39 25 C 41 24 40 22 39 23 C 37 24 37 28 37 33 L 40 33 C 40 30 40 27 39 25 Z"
          fill="#EA580C"
          stroke="#009A44"
          strokeWidth="0.5"
        />

        {/* Satyameva Jayate (సత్యమేవ జయతే) banner */}
        <rect x="23" y="49.5" width="22" height="4" rx="0.5" fill="#009A44" />
        <text
          x="34"
          y="52.8"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="2.4"
          fontWeight="bold"
        >
          సత్యమేవ జయతే
        </text>
      </g>

      {/* 4. MAIN TELUGU BRAND TYPOGRAPHY: "మీ సేవ" (Mee Seva) */}
      <g filter="url(#ms-text-shadow)">
        <text
          x="160"
          y="152"
          textAnchor="middle"
          fill="#009A44"
          stroke="#004D20"
          strokeWidth="1.2"
          style={{
            fontFamily: "'Anek Telugu', 'Gautami', 'Suranna', 'Tenali Ramakrishna', sans-serif",
            fontSize: '66px',
            fontWeight: '900',
            letterSpacing: '1px',
          }}
        >
          మీ సేవ
        </text>
      </g>

      {/* 5. OFFICIAL TELUGU TAGLINE: "సులభంగా, వేగంగా" (Sulabhanga, Veganga) */}
      {showTagline && (
        <g>
          <text
            x="160"
            y="184"
            textAnchor="middle"
            fill="#F37023"
            stroke="#B43E08"
            strokeWidth="0.5"
            style={{
              fontFamily: "'Anek Telugu', 'Gautami', 'Suranna', 'Tenali Ramakrishna', sans-serif",
              fontSize: '21px',
              fontWeight: '900',
              letterSpacing: '0.5px',
            }}
          >
            సులభంగా, వేగంగా
          </text>
        </g>
      )}
    </svg>
  );
};

/**
 * Composite Official AP Government + MeeSeva Header Brand Badge
 */
export const APGovMeeSevaBrand: React.FC<{
  className?: string;
  onClick?: () => void;
  showTagline?: boolean;
}> = ({ className = '', onClick, showTagline = true }) => {
  return (
    <div
      onClick={onClick}
      className={`flex items-center gap-3 cursor-pointer select-none group ${className}`}
      title="Government of Andhra Pradesh — MeeSeva Citizen Services Portal"
    >
      {/* Official MeeSeva Oval Logo as in official AP portal */}
      <div className="relative group-hover:scale-105 transition-transform shrink-0 drop-shadow-xs">
        <MeeSevaOfficialLogo height={52} showTagline={false} />
      </div>

      {/* Brand Inscription Text */}
      <div className="flex flex-col">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 leading-none">
            <span className="text-xl sm:text-2xl font-black text-emerald-800 tracking-tight font-sans">
              మీ సేవ
            </span>
            <span className="text-xl sm:text-2xl font-black tracking-tight uppercase">
              <span className="text-emerald-700">mee</span>
              <span className="text-orange-600">seva</span>
            </span>
          </div>
          <span className="hidden sm:inline-flex px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-900 border border-emerald-300">
            OFFICIAL PORTAL
          </span>
        </div>

        <div className="flex items-center gap-1.5 text-[10px] sm:text-xs text-gray-600 font-bold uppercase tracking-wider mt-0.5">
          <span className="text-emerald-800 font-bold">ఆంధ్రప్రదేశ్ ప్రభుత్వం</span>
          <span className="text-gray-300">•</span>
          <span className="text-orange-600 font-bold">సులభంగా, వేగంగా</span>
        </div>
      </div>
    </div>
  );
};

/**
 * Official AP Department Verified Crests
 */
export const APDepartmentBadge: React.FC<{
  department: string;
  size?: number;
  className?: string;
}> = ({ department, size = 36, className = '' }) => {
  const getDeptDetails = () => {
    switch (department.toLowerCase()) {
      case 'revenue':
      case 'ccla':
        return {
          title: 'Revenue Dept (CCLA)',
          te: 'రెవెన్యూ శాఖ',
          color: 'bg-emerald-100 text-emerald-800 border-emerald-300',
          symbol: '📜',
        };
      case 'agriculture':
      case 'rbk':
        return {
          title: 'Agriculture & RBK',
          te: 'వ్యవసాయ & రైతు భరోసా',
          color: 'bg-green-100 text-green-800 border-green-300',
          symbol: '🌾',
        };
      case 'civil_supplies':
      case 'epds':
        return {
          title: 'Civil Supplies & EPDS',
          te: 'పౌర సరఫరాల శాఖ',
          color: 'bg-amber-100 text-amber-900 border-amber-300',
          symbol: '🍚',
        };
      case 'health':
      case 'aarogyasri':
        return {
          title: 'Dr. YSR Aarogyasri',
          te: 'ఆరోగ్యశ్రీ హెల్త్ కేర్',
          color: 'bg-rose-100 text-rose-800 border-rose-300',
          symbol: '🏥',
        };
      case 'panchayat':
      case 'rural':
        return {
          title: 'Panchayat Raj & Rural',
          te: 'పంచాయతీ రాజ్ శాఖ',
          color: 'bg-teal-100 text-teal-800 border-teal-300',
          symbol: '🏛️',
        };
      case 'police':
        return {
          title: 'AP Police Citizen Seva',
          te: 'ఆంధ్రప్రదేశ్ పోలీస్',
          color: 'bg-blue-100 text-blue-900 border-blue-300',
          symbol: '👮',
        };
      case 'municipal':
      case 'cdma':
        return {
          title: 'Municipal Dept (CDMA)',
          te: 'పురపాలక శాఖ',
          color: 'bg-indigo-100 text-indigo-900 border-indigo-300',
          symbol: '🏙️',
        };
      default:
        return {
          title: 'Government of AP',
          te: 'ప్రభుత్వ సేవ',
          color: 'bg-emerald-100 text-emerald-800 border-emerald-300',
          symbol: '🏛️',
        };
    }
  };

  const dept = getDeptDetails();

  return (
    <div
      className={`inline-flex items-center gap-2 px-2.5 py-1 rounded-xl border ${dept.color} ${className}`}
      style={{ minHeight: size }}
    >
      <span className="text-base">{dept.symbol}</span>
      <div className="leading-tight">
        <div className="text-[11px] font-extrabold">{dept.title}</div>
        <div className="text-[9px] opacity-80 font-bold">{dept.te}</div>
      </div>
    </div>
  );
};

/**
 * Official Digital Certificate Verification Seal
 */
export const APDigitalGovSeal: React.FC<{
  size?: number;
  className?: string;
}> = ({ size = 80, className = '' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`select-none ${className}`}
      aria-label="Government of Andhra Pradesh Digital Certificate Seal"
    >
      <circle cx="50" cy="50" r="48" stroke="#047857" strokeWidth="2.5" fill="#F0FDF4" strokeDasharray="3 2" />
      <circle cx="50" cy="50" r="42" stroke="#065F46" strokeWidth="1.5" />
      <circle cx="50" cy="50" r="38" fill="#DCFCE7" />

      {/* Circular Inscription */}
      <path id="seal-text-path" d="M 16 50 A 34 34 0 1 1 84 50 A 34 34 0 1 1 16 50" fill="none" />
      <text fill="#064E3B" fontSize="4.8" fontWeight="bold" letterSpacing="0.08em">
        <textPath href="#seal-text-path" startOffset="0%">
          ★ GOVT OF ANDHRA PRADESH ★ DIGITALLY SIGNED & VERIFIED ★
        </textPath>
      </text>

      {/* Center Shield & Check */}
      <path
        d="M 50 32 L 62 37 V 48 C 62 55 57 62 50 65 C 43 62 38 55 38 48 V 37 L 50 32 Z"
        fill="#047857"
      />
      {/* Checkmark */}
      <path
        d="M 45 48 L 48 51 L 55 44"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text
        x="50"
        y="72"
        textAnchor="middle"
        fill="#065F46"
        fontSize="5"
        fontWeight="900"
      >
        MEESEVA
      </text>
    </svg>
  );
};
