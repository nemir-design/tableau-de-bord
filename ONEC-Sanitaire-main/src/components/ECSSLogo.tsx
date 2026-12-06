import React from 'react';

interface ECSSLogoProps {
  className?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showSubtitle?: boolean;
  subtitleText?: string;
  variant?: 'white-card' | 'transparent';
}

export const ECSSLogo: React.FC<ECSSLogoProps> = ({
  className = '',
  size = 'md',
  showSubtitle = false,
  subtitleText = 'Surveillance Sanitaire',
  variant = 'white-card'
}) => {
  const sizeMap = {
    xs: { px: 28, cardClass: 'rounded-lg p-0.5', textClass: 'text-[9px]' },
    sm: { px: 42, cardClass: 'rounded-xl p-1', textClass: 'text-[10px]' },
    md: { px: 84, cardClass: 'rounded-2xl p-2', textClass: 'text-xs' },
    lg: { px: 130, cardClass: 'rounded-3xl p-3', textClass: 'text-sm' },
    xl: { px: 170, cardClass: 'rounded-[32px] p-4', textClass: 'text-base' }
  };

  const { px, cardClass, textClass } = sizeMap[size];

  return (
    <div className={`inline-flex flex-col items-center justify-center ${className}`}>
      {/* Emblem SVG Container */}
      <div
        className={`relative flex items-center justify-center transition-transform duration-300 hover:scale-105 ${
          variant === 'white-card'
            ? `bg-white shadow-md border border-red-100 ${cardClass}`
            : ''
        }`}
        style={{ width: `${px}px`, height: `${px}px` }}
      >
        <svg
          viewBox="0 0 512 512"
          className="w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Outer Arc framing the upper circle */}
          <path
            d="M 160 365 C 105 315 88 232 118 160 C 152 78 245 42 328 75 C 382 96 422 145 432 202 C 435 220 422 232 408 228 C 396 224 394 208 388 196 C 362 142 300 110 240 118 C 175 127 125 180 125 245 C 125 292 148 332 185 356 C 196 363 192 378 180 376 C 172 374 165 370 160 365 Z"
            fill="#dc2626"
          />

          {/* Upper Right Arc */}
          <path
            d="M 390 135 C 418 170 432 214 428 258 C 426 270 412 274 406 262 C 402 254 404 242 404 232 C 404 195 388 162 362 138 C 354 130 364 118 374 122 C 380 125 386 130 390 135 Z"
            fill="#dc2626"
          />

          {/* Main Medical Cross in Vivid Red */}
          <path
            d="M 212 112 C 212 103 219 96 228 96 L 284 96 C 293 96 300 103 300 112 L 300 178 L 366 178 C 375 178 382 185 382 194 L 382 250 C 382 259 375 266 366 266 L 300 266 L 300 332 C 300 341 293 348 284 348 L 228 348 C 219 348 212 341 212 332 L 212 266 L 146 266 C 137 266 130 259 130 250 L 130 194 C 130 185 137 178 146 178 L 212 178 Z"
            fill="#dc2626"
          />

          {/* White Human Silhouette with Raised Arms */}
          <g fill="#ffffff">
            {/* Head */}
            <circle cx="256" cy="208" r="21" />

            {/* Raised Arms forming V shape */}
            <path d="M 256 242 C 265 242 278 238 292 222 C 308 204 318 185 320 183 C 322 180 317 182 310 188 C 298 200 286 216 270 236 C 267 240 262 245 256 248 C 250 245 245 240 242 236 C 226 216 214 200 202 188 C 195 182 190 180 192 183 C 194 185 204 204 220 222 C 234 238 247 242 256 242 Z" />
            
            {/* Body */}
            <path d="M 243 246 C 248 255 250 275 248 300 C 246 324 242 340 240 348 L 272 348 C 270 340 266 324 264 300 C 262 275 264 255 269 246 C 262 250 250 250 243 246 Z" />
          </g>

          {/* Heartbeat / ECG Waveform in Right Arm */}
          <path
            d="M 284 250 L 314 250 L 322 265 L 332 220 L 344 268 L 352 250 L 376 250"
            fill="none"
            stroke="#ffffff"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Supporting & Caring Hand at Bottom */}
          <path
            d="M 128 438 C 158 424 212 400 270 400 C 330 400 376 414 416 382 C 424 376 432 370 422 364 C 400 352 360 372 300 372 C 242 372 182 390 148 406 C 132 414 118 426 128 438 Z"
            fill="#dc2626"
          />
          <path
            d="M 132 436 C 170 412 230 388 300 388 C 362 388 404 366 422 334 C 426 326 416 320 408 326 C 378 348 340 360 286 360 C 220 360 170 380 140 408 C 126 422 120 430 132 436 Z"
            fill="#dc2626"
          />
          <path
            d="M 130 440 C 180 436 240 430 300 414 C 360 398 400 376 422 344 C 412 360 386 384 340 404 C 280 430 200 448 130 440 Z"
            fill="#b91c1c"
          />
        </svg>
      </div>

      {/* Subtitle Badge */}
      {showSubtitle && (
        <div className="mt-3 text-center">
          <span
            className={`font-black tracking-widest text-red-700 font-sans uppercase bg-red-50 px-3 py-1 rounded-full border border-red-200 ${textClass}`}
          >
            {subtitleText}
          </span>
        </div>
      )}
    </div>
  );
};

export default ECSSLogo;
