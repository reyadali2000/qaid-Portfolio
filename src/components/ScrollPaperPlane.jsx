import { useEffect, useRef, useState } from 'react';
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';

const FLIGHT_PATH = 'M -60 300 C 200 80, 520 500, 720 380 S 1120 120, 1560 310';

export default function ScrollPaperPlane() {
  const prefersReducedMotion = useReducedMotion();
  const pathRef = useRef(null);
  const dirRef = useRef(1);
  const [pathLength, setPathLength] = useState(1850);

  const { scrollYProgress } = useScroll();

  const rawX = useMotionValue(-60);
  const rawY = useMotionValue(300);
  const rawAngle = useMotionValue(0);

  const x = useSpring(rawX, { stiffness: 180, damping: 28, mass: 0.35 });
  const y = useSpring(rawY, { stiffness: 180, damping: 28, mass: 0.35 });
  const rotate = useSpring(rawAngle, { stiffness: 95, damping: 20, mass: 0.4 });

  // Drawn trail dash offset + opacity envelopes (dims gently over the lime CTA band)
  const dashOffset = useTransform(scrollYProgress, [0, 1], [pathLength, 0]);
  const planeOpacity = useTransform(
    scrollYProgress,
    [0, 0.04, 0.72, 0.8, 0.88, 0.94, 1],
    [0, 1, 1, 0.28, 0.85, 0.85, 0]
  );
  const ringOpacity = useTransform(
    scrollYProgress,
    [0, 0.04, 0.72, 0.8, 0.88, 0.94, 1],
    [0, 0.5, 0.5, 0.14, 0.45, 0.45, 0]
  );

  // Traveling light pulse along the already-drawn contrail
  const pulseOffset = useMotionValue(0);

  useEffect(() => {
    if (pathRef.current) {
      const len = pathRef.current.getTotalLength();
      if (len > 0) setPathLength(len);
    }
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const controls = animate(pulseOffset, -564, {
      duration: 1.35,
      repeat: Infinity,
      ease: 'linear',
      delay: 0.5,
    });
    return () => controls.stop();
  }, [prefersReducedMotion, pulseOffset]);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const updateAlongCurve = (progress) => {
      const el = pathRef.current;
      if (!el) return;
      const total = el.getTotalLength();
      const clamped = Math.min(1, Math.max(0, progress));
      const dist = clamped * total;
      const pt = el.getPointAtLength(dist);
      const ahead = el.getPointAtLength(Math.min(total, dist + 2));
      const behind = el.getPointAtLength(Math.max(0, dist - 2));

      rawX.set(pt.x);
      rawY.set(pt.y);

      const dx = ahead.x - behind.x;
      const dy = ahead.y - behind.y;
      if (Math.abs(dx) > 0.001 || Math.abs(dy) > 0.001) {
        // +39 deg aligns the paper plane nose (which points upper-right at ~-39 deg)
        const baseTangent = (Math.atan2(dy, dx) * 180) / Math.PI + 39;
        const turn = dirRef.current === -1 ? 180 : 0;
        rawAngle.set(baseTangent + turn);
      }
    };

    updateAlongCurve(scrollYProgress.get());

    const unsubscribe = scrollYProgress.on('change', (latest) => {
      const prev = scrollYProgress.getPrevious() ?? latest;
      if (latest > prev + 0.0005) dirRef.current = 1;
      else if (latest < prev - 0.0005) dirRef.current = -1;
      updateAlongCurve(latest);
    });

    return () => unsubscribe();
  }, [prefersReducedMotion, rawAngle, rawX, rawY, scrollYProgress]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5] overflow-hidden"
      style={{ contain: 'layout paint style', isolation: 'isolate' }}
    >
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        overflow="hidden"
      >
        <defs>
          <clipPath id="paper-plane-clip">
            <rect x="0" y="0" width="1440" height="900" />
          </clipPath>

          <filter id="paper-plane-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="paper-trail-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <mask id="drawn-trail-mask">
            <motion.path
              d={FLIGHT_PATH}
              stroke="#ffffff"
              strokeWidth="6"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={pathLength}
              style={{ strokeDashoffset: dashOffset }}
            />
          </mask>
        </defs>

        <g clipPath="url(#paper-plane-clip)">
          {/* Hidden measurement path */}
          <path ref={pathRef} d={FLIGHT_PATH} fill="none" stroke="none" />

          {/* 1. Faint Dashed Trajectory Guide Ahead */}
          <path
            d={FLIGHT_PATH}
            stroke="#9fb4d8"
            strokeWidth="1"
            fill="none"
            strokeDasharray="5 10"
            opacity="0.14"
          />

          {!prefersReducedMotion && (
            <>
              {/* 2. Scroll-Drawn Glowing Solid Contrail */}
              <motion.path
                d={FLIGHT_PATH}
                stroke="#38bdf8"
                strokeWidth="1.5"
                fill="none"
                strokeLinecap="round"
                strokeDasharray={pathLength}
                filter="url(#paper-trail-glow)"
                style={{ strokeDashoffset: dashOffset, opacity: 0.36 }}
              />

              {/* 3. Traveling Light Pulse Along Drawn Trail */}
              <motion.path
                d={FLIGHT_PATH}
                stroke="rgba(56, 189, 248, 0.55)"
                strokeWidth="1.5"
                fill="none"
                strokeLinecap="round"
                strokeDasharray="44 520"
                mask="url(#drawn-trail-mask)"
                style={{ strokeDashoffset: pulseOffset }}
              />

              {/* 4. Origami Paper Plane + Outer Ring + Nose Beacon */}
              <motion.g
                filter="url(#paper-plane-glow)"
                style={{
                  x,
                  y,
                  rotate,
                  opacity: planeOpacity,
                  willChange: 'transform',
                }}
              >
                <motion.circle
                  cx="0"
                  cy="0"
                  r="28"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="1"
                  style={{ opacity: ringOpacity }}
                />

                <g transform="scale(0.1) translate(-252 -216)">
                  {/* Main Upper Wing */}
                  <polygon points="491.2,35 8.8,285.4 152.4,339" fill="#38bdf8" />
                  {/* Inner Shaded Fold */}
                  <path
                    d="M155.2,342.2l47.6,137.2l68.4-99.2l-48.4-20.4l0,0L494,36.6L155.2,342.2L155.2,342.2z"
                    fill="#0284c7"
                  />
                  {/* Lower Wing */}
                  <path
                    d="M423.6,441l77.2-408L228.4,359.4L423.6,441z"
                    fill="#9fb4d8"
                    opacity="0.88"
                  />
                  {/* Crisp Edge Highlights */}
                  <polygon
                    points="491.2,35 8.8,285.4 152.4,339"
                    fill="none"
                    stroke="rgba(245,245,245,0.45)"
                    strokeWidth="6"
                  />
                </g>

                {/* Bright Nose Beacon */}
                <circle cx="24" cy="-18" r="2.2" fill="#f5f5f5" />
              </motion.g>
            </>
          )}
        </g>
      </svg>
    </div>
  );
}
