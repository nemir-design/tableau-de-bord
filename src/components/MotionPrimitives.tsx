import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface AnimatedNumberProps {
  value: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
  durationMs?: number;
  className?: string;
  locale?: boolean;
}

export const AnimatedNumber: React.FC<AnimatedNumberProps> = ({
  value,
  decimals = 0,
  suffix = '',
  prefix = '',
  durationMs = 950,
  className = '',
  locale = true,
}) => {
  const safeTarget = Number.isFinite(value) ? value : 0;
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const [displayValue, setDisplayValue] = useState<number>(prefersReduced ? safeTarget : 0);
  const prevTargetRef = useRef<number>(prefersReduced ? safeTarget : 0);

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      setDisplayValue(safeTarget);
      prevTargetRef.current = safeTarget;
      return;
    }

    const startVal = prevTargetRef.current;
    const delta = safeTarget - startVal;
    if (delta === 0) {
      setDisplayValue(safeTarget);
      return;
    }

    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / durationMs);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - t, 3);
      const current = startVal + delta * eased;
      setDisplayValue(current);

      if (t < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplayValue(safeTarget);
        prevTargetRef.current = safeTarget;
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [safeTarget, durationMs]);

  const formatted =
    decimals > 0
      ? displayValue.toFixed(decimals)
      : locale
      ? Math.round(displayValue).toLocaleString('fr-FR')
      : String(Math.round(displayValue));

  return (
    <span className={`tabular-nums ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};

interface AnimatedProgressBarProps {
  percent: number;
  className?: string;
  barClassName?: string;
  delay?: number;
  inView?: boolean;
}

export const AnimatedProgressBar: React.FC<AnimatedProgressBarProps> = ({
  percent,
  className = 'w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden',
  barClassName = 'bg-emerald-500 h-full rounded-full',
  delay = 0.08,
  inView = false,
}) => {
  const clamped = Math.max(0, Math.min(100, percent || 0));
  return (
    <div className={className}>
      <motion.div
        initial={{ scaleX: 0 }}
        animate={inView ? undefined : { scaleX: 1 }}
        whileInView={inView ? { scaleX: 1 } : undefined}
        viewport={inView ? { once: true, amount: 0.2 } : undefined}
        transition={{ duration: 0.85, delay, ease: EASE_OUT_EXPO }}
        style={{ width: `${clamped}%`, transformOrigin: 'left center' }}
        className={barClassName}
      />
    </div>
  );
};

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export const RevealBlock: React.FC<RevealProps> = ({
  children,
  delay = 0,
  y = 14,
  className = '',
}) => (
  <motion.div
    initial={{ opacity: 0, y }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.42, delay, ease: EASE_OUT_EXPO }}
    className={className}
  >
    {children}
  </motion.div>
);

export const ScrollReveal: React.FC<RevealProps> = ({
  children,
  delay = 0,
  y = 20,
  className = '',
}) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.12 }}
    transition={{ duration: 0.5, delay, ease: EASE_OUT_EXPO }}
    className={className}
  >
    {children}
  </motion.div>
);

export const StaggerContainer: React.FC<{
  children: React.ReactNode;
  className?: string;
  delayChildren?: number;
  staggerChildren?: number;
}> = ({ children, className = '', delayChildren = 0.04, staggerChildren = 0.06 }) => (
  <motion.div
    initial="hidden"
    animate="visible"
    variants={{
      hidden: {},
      visible: {
        transition: {
          staggerChildren,
          delayChildren,
        },
      },
    }}
    className={className}
  >
    {children}
  </motion.div>
);

export const ScrollStaggerContainer: React.FC<{
  children: React.ReactNode;
  className?: string;
  delayChildren?: number;
  staggerChildren?: number;
}> = ({ children, className = '', delayChildren = 0.04, staggerChildren = 0.06 }) => (
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.1 }}
    variants={{
      hidden: {},
      visible: {
        transition: {
          staggerChildren,
          delayChildren,
        },
      },
    }}
    className={className}
  >
    {children}
  </motion.div>
);

export const StaggerItem: React.FC<{
  children: React.ReactNode;
  className?: string;
  hoverLift?: boolean;
  onClick?: () => void;
}> = ({ children, className = '', hoverLift = false, onClick }) => (
  <motion.div
    variants={{
      hidden: { opacity: 0, y: 16, scale: 0.98 },
      visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 0.42, ease: EASE_OUT_EXPO },
      },
    }}
    whileHover={
      hoverLift
        ? {
            y: -4,
            transition: { duration: 0.18, ease: EASE_OUT_EXPO },
          }
        : undefined
    }
    whileTap={onClick ? { scale: 0.985 } : undefined}
    onClick={onClick}
    className={className}
  >
    {children}
  </motion.div>
);

interface AnimatedSparklineProps {
  data: number[];
  color?: string;
  height?: number;
  delay?: number;
  className?: string;
}

export const AnimatedSparkline: React.FC<AnimatedSparklineProps> = ({
  data,
  color = '#3b82f6',
  height = 38,
  delay = 0.15,
  className = '',
}) => {
  const gradId = useId().replace(/:/g, '');
  const width = 160;
  const padY = 5;

  const { linePath, areaPath, lastX, lastY } = useMemo(() => {
    const safe = data.length >= 2 ? data : [0, 1];
    const min = Math.min(...safe);
    const max = Math.max(...safe);
    const span = max - min || 1;
    const pts = safe.map((val, idx) => {
      const x = (idx / (safe.length - 1)) * width;
      const y = height - padY - ((val - min) / span) * (height - padY * 2);
      return { x: Number(x.toFixed(1)), y: Number(y.toFixed(1)) };
    });

    const line = pts
      .map((p, i) => {
        if (i === 0) return `M ${p.x} ${p.y}`;
        const prev = pts[i - 1];
        const cx = ((prev.x + p.x) / 2).toFixed(1);
        return `C ${cx} ${prev.y}, ${cx} ${p.y}, ${p.x} ${p.y}`;
      })
      .join(' ');

    const last = pts[pts.length - 1];
    const area = `${line} L ${last.x} ${height} L 0 ${height} Z`;

    return { linePath: line, areaPath: area, lastX: last.x, lastY: last.y };
  }, [data, height]);

  return (
    <div className={`w-full overflow-hidden ${className}`}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full overflow-visible"
        style={{ height }}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`spark-${gradId}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.26" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path
          d={areaPath}
          fill={`url(#spark-${gradId})`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: delay + 0.15, ease: EASE_OUT_EXPO }}
        />
        <motion.path
          d={linePath}
          fill="none"
          stroke={color}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0.4 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.05, delay, ease: EASE_OUT_EXPO }}
        />
        <motion.circle
          cx={lastX}
          cy={lastY}
          r="3.2"
          fill={color}
          stroke="#ffffff"
          strokeWidth="1.5"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3, delay: delay + 0.85, ease: EASE_OUT_EXPO }}
        />
      </svg>
    </div>
  );
};

interface AnimatedRingGaugeProps {
  percent: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  trackColor?: string;
  label?: string;
  inView?: boolean;
}

export const AnimatedRingGauge: React.FC<AnimatedRingGaugeProps> = ({
  percent,
  size = 54,
  strokeWidth = 5,
  color = '#0d9488',
  trackColor = 'rgba(148,163,184,0.2)',
  label,
  inView = false,
}) => {
  const clamped = Math.max(0, Math.min(100, percent || 0));
  const r = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * r;
  const offset = circumference * (1 - clamped / 100);

  return (
    <div className="relative inline-flex items-center justify-center shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={trackColor}
          strokeWidth={strokeWidth}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={inView ? undefined : { strokeDashoffset: offset }}
          whileInView={inView ? { strokeDashoffset: offset } : undefined}
          viewport={inView ? { once: true, amount: 0.3 } : undefined}
          transition={{ duration: 1.05, delay: 0.15, ease: EASE_OUT_EXPO }}
        />
      </svg>
      <span className="absolute text-[10px] font-black tabular-nums text-slate-800 dark:text-slate-100">
        {label ?? `${Math.round(clamped)}%`}
      </span>
    </div>
  );
};

interface AnimatedModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  maxWidthClass?: string;
}

export const AnimatedModal: React.FC<AnimatedModalProps> = ({
  isOpen,
  onClose,
  children,
  maxWidthClass = 'max-w-lg',
}) => (
  <AnimatePresence>
    {isOpen && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 8 }}
          transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
          onClick={(e) => e.stopPropagation()}
          className={`w-full ${maxWidthClass}`}
        >
          {children}
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);
