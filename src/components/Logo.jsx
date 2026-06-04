function Logo({ size = 36, color = "#c8102e", showName = true, nameColor }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
        style={{ flexShrink: 0 }}
      >
        {/* خريطة فلسطين مبسّطة بألوان العلم */}
        <defs>
          <linearGradient id="palFlag" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#000000" />
            <stop offset="33%" stopColor="#000000" />
            <stop offset="33%" stopColor="#ffffff" />
            <stop offset="66%" stopColor="#ffffff" />
            <stop offset="66%" stopColor="#007a3d" />
            <stop offset="100%" stopColor="#007a3d" />
          </linearGradient>
        </defs>
        <path
          d="M58 8 L52 20 L54 32 L48 42 L50 54 L44 66 L46 78 L40 90 L36 94 L34 88 L36 76 L32 64 L38 52 L34 40 L40 28 L38 16 L44 6 Z"
          fill="url(#palFlag)"
          stroke="#c8102e"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
      {showName && (
        <span style={{ fontSize: size * 0.85, fontWeight: "bold", color: nameColor || color }}>
          غِرزة
        </span>
      )}
    </div>
  );
}

export default Logo;