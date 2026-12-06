interface EcoLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'hero';
  showText?: boolean;
  framed?: boolean;
}

export function EcoLogo({
  className = '',
  size = 'md',
  showText = true,
  framed = false,
}: EcoLogoProps) {
  const iconSizes = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
    hero: 'w-20 h-20',
  };

  const textSizes = {
    sm: 'text-base',
    md: 'text-lg',
    lg: 'text-2xl',
    hero: 'text-4xl',
  };

  const content = (
    <div className={`flex items-center gap-2.5 font-bold tracking-tight select-none ${className}`}>
      {/* Precision Leaf Recycling Symbol */}
      <svg
        className={`${iconSizes[size]} text-[#00a86b] shrink-0`}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Top Leaf Arrow */}
        <path
          d="M50 8C55 8 68 18 64 30C61 39 49 39 44 42C41 40 43 33 46 27C49 21 44 14 38 12L44 8L50 8Z"
          fill="currentColor"
        />
        {/* Right Leaf Arrow */}
        <path
          d="M85 70C82 74 69 82 58 76C50 71 52 59 49 53C52 51 58 54 64 54C71 54 75 48 76 42L81 48L85 70Z"
          fill="currentColor"
        />
        {/* Left Leaf Arrow */}
        <path
          d="M15 65C14 60 21 47 32 46C41 45 47 54 53 57C53 60 47 63 42 61C36 59 29 63 26 69L21 65L15 65Z"
          fill="currentColor"
        />
        {/* Precision stylized recycling leaf loop */}
        <path
          d="M48 16C58 16 66 22 66 32C66 35 63 37 60 37C57 37 54 35 54 32C54 26 49 22 43 23C42 21 44 18 48 16Z"
          fill="#10b981"
        />
        <path
          d="M74 58C79 66 75 75 66 79C63 80 61 78 61 74C61 71 63 68 66 67C71 64 72 58 69 53C71 53 73 55 74 58Z"
          fill="#059669"
        />
        <path
          d="M26 66C21 58 23 48 31 43C34 41 36 43 36 46C36 49 34 52 31 54C27 58 28 65 33 69C31 69 28 68 26 66Z"
          fill="#047857"
        />
      </svg>

      {showText && (
        <span className={`${textSizes[size]} font-extrabold text-[#006947] tracking-tight font-outfit`}>
          Eco<span className="text-[#00a86b]">Collect</span>
        </span>
      )}
    </div>
  );

  if (framed) {
    return (
      <div className="bg-white rounded-3xl p-8 border border-emerald-100 shadow-sm flex items-center justify-center">
        {content}
      </div>
    );
  }

  return content;
}
