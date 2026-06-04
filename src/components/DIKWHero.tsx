import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, Orbit, Compass, Layers, Zap, Cpu, HelpCircle, 
  Dribbble, Activity, ChevronRight, Sliders, Settings, Star,
  Database, Fingerprint, Lock, Brain
} from 'lucide-react';

interface DIKWHeroProps {
  onTransitionComplete: () => void;
}

type VisualEffect = 'PRISM' | 'ORBITS' | 'QUANTUM_SWARM' | 'DATA_RAIN';

interface QuantumNode {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
}

interface RainStream {
  id: number;
  left: number;
  delay: string;
  duration: string;
  chars: string[];
}

export default function DIKWHero({ onTransitionComplete }: DIKWHeroProps) {
  const [isWarping, setIsWarping] = useState(false);
  const [activeEffect, setActiveEffect] = useState<VisualEffect>('PRISM');
  const containerRef = useRef<HTMLDivElement>(null);

  // Fluctuating Live Telemetry State to animate metric measurements inside the HUD units
  const [telemetry, setTelemetry] = useState({
    bandwidth: 14.8,
    entities: 3412892,
    wisdomCoeff: 0.985,
  });

  useEffect(() => {
    const t = setInterval(() => {
      setTelemetry(prev => ({
        bandwidth: Number((14.2 + Math.random() * 1.5).toFixed(1)),
        entities: prev.entities + Math.floor(Math.random() * 24) - 8,
        wisdomCoeff: Number((0.981 + Math.random() * 0.012).toFixed(3)),
      }));
    }, 1300);
    return () => clearInterval(t);
  }, []);

  // Active hover states for vertices
  const [hoveredVertex, setHoveredVertex] = useState<'EXPERIENCE' | 'KNOWLEDGE' | 'WISDOM' | null>(null);

  // Mouse absolute tracking position for interactive laser traces
  const [mousePos, setMousePos] = useState({ x: 400, y: 300 });
  const [targetMouse, setTargetMouse] = useState({ x: 400, y: 300 });

  // Draggable triangle vertex percentages
  const [vertices, setVertices] = useState({
    WISDOM: { x: 50, y: 22, color: '#818cf8', glow: 'rgba(129,140,248,0.45)', label: '智慧/AGI' },
    EXPERIENCE: { x: 18, y: 78, color: '#6366f1', glow: 'rgba(99,102,241,0.45)', label: '经验/Trace' },
    KNOWLEDGE: { x: 82, y: 78, color: '#4f46e5', glow: 'rgba(79,70,229,0.45)', label: '知识/Graph' }
  });

  const [activeDrag, setActiveDrag] = useState<'WISDOM' | 'EXPERIENCE' | 'KNOWLEDGE' | null>(null);

  // Background flying cosmic microdust particles (General cosmic effect)
  const [cosmicParticles, setCosmicParticles] = useState<{ id: number; angle: number; r: number; speed: number; size: number }[]>([]);

  // Quantum Swarm active nodes
  const [swarmNodes, setSwarmNodes] = useState<QuantumNode[]>([]);
  const requestRef = useRef<number | null>(null);

  // Data Rain stream array
  const [rainStreams, setRainStreams] = useState<RainStream[]>([]);

  // 1. Initialize general cosmic backdrop stars
  useEffect(() => {
    const particles = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      angle: Math.random() * Math.PI * 2,
      r: Math.random() * 280 + 30,
      speed: 0.5 + Math.random() * 1.2,
      size: Math.random() * 2.2 + 0.8
    }));
    setCosmicParticles(particles);
  }, []);

  // Animate the flying cosmic stars
  useEffect(() => {
    const handle = setInterval(() => {
      setCosmicParticles(prev => 
        prev.map(p => {
          let nextR = p.r + p.speed;
          if (nextR > 420) nextR = 10;
          return { ...p, r: nextR };
        })
      );
    }, 32);
    return () => clearInterval(handle);
  }, []);

  // 2. Quantum Swarm initialization and physics loop (Friction, Bounds, Connection lines, Mouse Repulsion)
  useEffect(() => {
    // Generate 42 responsive constellation nodes in premium indigo-slate hues
    const colors = ['#818cf8', '#6366f1', '#4f46e5', '#3b82f6', '#475569'];
    const nodes: QuantumNode[] = Array.from({ length: 42 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // percentage based coordinates
      y: Math.random() * 100,
      vx: (Math.random() - 0.5) * 0.18,
      vy: (Math.random() - 0.5) * 0.18,
      size: Math.random() * 3 + 1.5,
      color: colors[i % colors.length]
    }));
    setSwarmNodes(nodes);
  }, [activeEffect === 'QUANTUM_SWARM']);

  useEffect(() => {
    if (activeEffect !== 'QUANTUM_SWARM') return;

    let animFrame: number;
    const updatePhysics = () => {
      setSwarmNodes(prevNodes => 
        prevNodes.map(node => {
          let nx = node.x + node.vx;
          let ny = node.y + node.vy;

          // Bounce off boundary percentage walls
          let nvx = node.vx;
          let nvy = node.vy;

          if (nx < 2 || nx > 98) {
            nvx = -nvx;
            nx = Math.max(2, Math.min(98, nx));
          }
          if (ny < 2 || ny > 98) {
            nvy = -nvy;
            ny = Math.max(2, Math.min(98, ny));
          }

          // Small cursor repulsion logic inside the swarm
          // Convert current mouse position to estimated percentages
          if (containerRef.current) {
            const rect = containerRef.current.getBoundingClientRect();
            const mousePctX = (mousePos.x / rect.width) * 100;
            const mousePctY = (mousePos.y / rect.height) * 100;

            const dx = nx - mousePctX;
            const dy = ny - mousePctY;
            const dist = Math.sqrt(dx * dx + dy * dy);

            // Repulsion influence (within 15% distance range)
            if (dist < 15 && dist > 0.1) {
              const force = (15 - dist) * 0.012;
              nvx += (dx / dist) * force;
              nvy += (dy / dist) * force;
            }
          }

          // Friction damping to prevent explosion
          nvx = Math.max(-0.4, Math.min(0.4, nvx * 0.98));
          nvy = Math.max(-0.4, Math.min(0.4, nvy * 0.98));

          return {
            ...node,
            x: nx,
            y: ny,
            vx: nvx,
            vy: nvy
          };
        })
      );
      animFrame = requestAnimationFrame(updatePhysics);
    };

    animFrame = requestAnimationFrame(updatePhysics);
    return () => cancelAnimationFrame(animFrame);
  }, [activeEffect, mousePos]);

  // 3. Ethereal Matrix Data Rain setup
  useEffect(() => {
    if (activeEffect !== 'DATA_RAIN') return;

    const charsPool = [
      '0', '1', 'AIDA', '智慧', '经验', '知识', 'TRINITY', 'AGI', 'MATRIX', 
      'α', 'β', 'γ', 'Δ', 'Ω', 'COGNITIVE', 'X', 'Y', 'Z', '0x1F', '0x7B', '9', '7'
    ];

    const streams: RainStream[] = Array.from({ length: 24 }).map((_, i) => {
      // Pick random characters for each stream
      const colChars = Array.from({ length: Math.floor(Math.random() * 8) + 6 }).map(
        () => charsPool[Math.floor(Math.random() * charsPool.length)]
      );

      return {
        id: i,
        left: (i / 24) * 94 + 3, // columns spaced out horizontally
        delay: `${Math.random() * 4}s`,
        duration: `${5 + Math.random() * 7}s`,
        chars: colChars
      };
    });

    setRainStreams(streams);
  }, [activeEffect]);

  // Smooth cursor tracking lag interpolation
  useEffect(() => {
    let frameId: number;
    const animateCursor = () => {
      setMousePos(prev => {
        const dx = targetMouse.x - prev.x;
        const dy = targetMouse.y - prev.y;
        if (Math.abs(dx) < 0.1 && Math.abs(dy) < 0.1) return targetMouse;
        return {
          x: prev.x + dx * 0.16,
          y: prev.y + dy * 0.16
        };
      });
      frameId = requestAnimationFrame(animateCursor);
    };
    frameId = requestAnimationFrame(animateCursor);
    return () => cancelAnimationFrame(frameId);
  }, [targetMouse]);

  // Track cursor position inside the glass container frame for 3D gyro tilt and interactive tracker
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const relativeX = e.clientX - rect.left;
    const relativeY = e.clientY - rect.top;

    setTargetMouse({ x: relativeX, y: relativeY });
  };

  const handleMouseUp = () => {
    setActiveDrag(null);
  };

  // Warp completion visual trigger
  const runTrinityWarp = () => {
    setIsWarping(true);
    setTimeout(() => {
      onTransitionComplete();
    }, 1100);
  };

  // Coordinates of the rigid Equilateral Topology Triangle (Width: 440px, Height: 360px)
  const pinX = 320;
  const pinY = 70;
  const leftX = 120;
  const leftY = 430;
  const rightX = 520;
  const rightY = 430;

  // Calculate coordinates for the exact centroid
  const centroidX = 320;
  const centroidY = 310;

  // Compute smooth normalized tilt based on animated mousePos
  const getNormalizeMouseOffset = () => {
    if (!containerRef.current) return { x: 0, y: 0 };
    const rect = containerRef.current.getBoundingClientRect();
    const relX = mousePos.x - rect.width / 2;
    const relY = mousePos.y - rect.height / 2;
    return {
      x: relX / (rect.width / 2),
      y: relY / (rect.height / 2)
    };
  };

  const normOffset = getNormalizeMouseOffset();
  const tiltX = -normOffset.y * 11; // max 11 degrees X tilt
  const tiltY = normOffset.x * 12;  // max 12 degrees Y tilt

  // Starburst points for warp animation transition
  const warpDots = Array.from({ length: 65 }).map((_, i) => {
    const angle = (i / 65) * Math.PI * 2;
    const d = 220 + Math.random() * 280;
    return {
      id: i,
      x: Math.cos(angle) * d,
      y: Math.sin(angle) * d,
      size: Math.random() * 4.5 + 1.5,
    };
  });

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      className="relative w-full min-h-[92vh] rounded-[36px] bg-[#02040e]/95 border border-indigo-950/40 text-slate-100 flex flex-col justify-between overflow-hidden p-6 sm:p-8 select-none transition-all duration-1000"
    >
      <style>{`
        @keyframes flow-particles-up {
          to {
            stroke-dashoffset: -200px;
          }
        }
        .flowing-link-line {
          animation: flow-particles-up 3.5s linear infinite;
        }
      `}</style>

      {/* 
        =========================================
        SCI-FI SPACE ATMOSPHERE BACKGROUNDS
        =========================================
      */}
      {/* Dynamic Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.08] pointer-events-none bg-grid-glow bg-[size:35px_35px] mix-blend-screen" />

      {/* Radiant Glow Orb underneath (Unified sleek Indigo and Slate glow) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full blur-[160px] pointer-events-none opacity-30">
        <div className="inset-0 absolute rounded-full bg-gradient-to-tr from-indigo-500/15 via-slate-800/10 to-transparent" />
      </div>

      {/* Elegant scan beam */}
      <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent animate-scanline pointer-events-none" />

      {/* Warp transition overlay particles */}
      <AnimatePresence>
        {isWarping && (
          <div className="absolute inset-0 z-50 pointer-events-none flex items-center justify-center bg-slate-950/30 backdrop-blur-[3px]">
            {warpDots.map((dot) => (
              <motion.div
                key={dot.id}
                initial={{ scale: 1.5, x: 0, y: 0, opacity: 1 }}
                animate={{ 
                  x: dot.x, 
                  y: dot.y, 
                  scale: [1.5, 4, 0],
                  opacity: [1, 0.85, 0] 
                }}
                transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
                className="absolute rounded-full bg-indigo-400 shadow-[0_0_20px_rgba(129,140,248,0.9)]"
                style={{ width: dot.size, height: dot.size }}
              />
            ))}
            <motion.div
              initial={{ scale: 0.1, opacity: 1 }}
              animate={{ scale: 11, opacity: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="absolute w-44 h-44 rounded-full border-[8px] border-indigo-400/90 shadow-[0_0_75px_rgba(129,140,248,0.6)]"
            />
          </div>
        )}
      </AnimatePresence>

      {/* 
        =========================================
        TOP INTERACTIVE SWITCHER BAR FOR 4 EFFECTS
        =========================================
      */}
      <div className="z-40 w-full flex flex-col md:flex-row items-center justify-between gap-4 bg-slate-950/80 border border-indigo-950/30 p-2.5 rounded-2xl backdrop-blur-2xl transition-all duration-500 shadow-xl">
        <div className="flex items-center gap-2.5 self-start md:self-auto pl-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/25 flex items-center justify-center">
            <Orbit className="w-4.5 h-4.5 text-indigo-400 animate-spin" style={{ animationDuration: '9s' }} />
          </div>
          <div className="text-left font-mono">
            <span className="text-[10px] font-bold text-indigo-300 tracking-widest block uppercase">AIDA TRINITY SPACE</span>
            <span className="text-[8px] text-slate-500 uppercase block leading-none">全息交互模式验证座舱</span>
          </div>
        </div>

        {/* The 4 Effects Switch Buttons */}
        <div className="grid grid-cols-2 lg:flex items-center gap-1.5 p-1 bg-[#040816]/90 rounded-xl border border-indigo-950/50 w-full md:w-auto">
          {([
            { id: 'PRISM', label: 'PRISM 光透镜', icon: Sparkles },
            { id: 'ORBITS', label: 'ORBITS 绕星轨', icon: Orbit },
            { id: 'QUANTUM_SWARM', label: 'SWARM 量子拓', icon: ShareIcon },
            { id: 'DATA_RAIN', label: 'MATRIX 数据雨', icon: Layers }
          ] as { id: VisualEffect; label: string; icon: any }[]).map((fx) => {
            const isSel = activeEffect === fx.id;
            const FxIcon = fx.icon;
            return (
              <button
                key={fx.id}
                onClick={() => {
                  setActiveEffect(fx.id);
                }}
                className={`flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-[10px] font-medium font-mono cursor-pointer transition-all duration-300 ${
                  isSel 
                    ? 'bg-indigo-950/60 text-white border border-indigo-500/40 shadow-inner' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-indigo-950/10'
                }`}
              >
                <FxIcon className={`w-3.5 h-3.5 ${isSel ? 'text-indigo-400' : 'text-slate-500'}`} />
                <span>{fx.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 
        =========================================
        MAIN GRAPHICS VIEWPORT (Triangulation Stage)
        =========================================
      */}
      <div className="w-full flex-1 relative flex flex-col items-center justify-center py-10 z-10">
        
        {/* Underlay canvas layers for visual constellation effects */}
        <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden rounded-3xl z-[1]">
          {/* EFFECT 3. QUANTUM_SWARM ACTIVE BACKGROUND */}
          <AnimatePresence>
            {activeEffect === 'QUANTUM_SWARM' && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.85 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 w-full h-full"
              >
                <svg className="absolute inset-0 w-full h-full">
                  <g stroke="#ffffff" strokeWidth="0.5" className="opacity-[0.11]">
                    {swarmNodes.map((n1, i) => {
                      return swarmNodes.slice(i + 1).map((n2) => {
                        const dx = n1.x - n2.x;
                        const dy = n1.y - n2.y;
                        const dist = Math.sqrt(dx * dx + dy * dy);
                        if (dist < 14) {
                          return (
                            <line
                              key={`${n1.id}-${n2.id}`}
                              x1={`${n1.x}%`}
                              y1={`${n1.y}%`}
                              x2={`${n2.x}%`}
                              y2={`${n2.y}%`}
                              style={{ opacity: 1 - dist / 14 }}
                            />
                          );
                        }
                        return null;
                      });
                    })}
                  </g>
                  {swarmNodes.map((node) => (
                    <circle
                      key={node.id}
                      cx={`${node.x}%`}
                      cy={`${node.y}%`}
                      r={node.size}
                      fill={node.color}
                      opacity={0.35}
                    />
                  ))}
                </svg>
              </motion.div>
            )}
          </AnimatePresence>

          {/* EFFECT 4. DATA_RAIN ACTIVE BACKGROUND */}
          <AnimatePresence>
            {activeEffect === 'DATA_RAIN' && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.7 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 w-full h-full flex justify-between px-6 pointer-events-none"
              >
                {rainStreams.map((stream) => (
                  <div
                    key={stream.id}
                    className="flex flex-col text-[9px] font-mono select-none pointer-events-none text-indigo-400 font-extrabold"
                    style={{
                      position: 'absolute',
                      left: `${stream.left}%`,
                      top: '-15%',
                      transform: 'translateY(-10px)',
                      animationName: 'matrixRain',
                      animationTimingFunction: 'linear',
                      animationIterationCount: 'infinite',
                      animationDelay: stream.delay,
                      animationDuration: stream.duration,
                      opacity: 0.14
                    }}
                  >
                    {stream.chars.map((char, index) => (
                      <span 
                        key={index} 
                        className={index === stream.chars.length - 1 ? "text-cyan-300 drop-shadow-[0_0_4px_#22d3ee] animate-pulse" : ""}
                        style={{ color: index % 3 === 0 ? '#818cf8' : undefined }}
                      >
                        {char}
                      </span>
                    ))}
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* 
          =========================================
          THE RIGID EQUILATERAL TOPOLOGY TREE (3D TILTING)
          =========================================
        */}
        <motion.div
          style={{
            transformStyle: 'preserve-3d',
            rotateX: tiltX,
            rotateY: tiltY,
            perspective: 1200,
          }}
          className="relative w-[640px] h-[520px] transition-transform duration-300 ease-out"
        >
          {/* AIDA Display Title floating inside the 3D grid context centered at top */}
          <div 
            className="absolute top-[-70px] left-0 right-0 text-center pointer-events-none select-none z-10"
            style={{ transform: 'translateZ(45px)' }}
          >
            <span className="text-[10px] font-mono font-extrabold tracking-[0.3em] text-indigo-500 uppercase block mb-1">
              AIDA TRINITY SPACE COCKPIT
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-wide text-center font-sans text-slate-100">
              <span className="drop-shadow-[0_0_15px_rgba(255,255,255,0.12)]">智慧</span>
              <span className="text-indigo-500/60 mx-4 font-sans font-extralight">=</span>
              <span className="drop-shadow-[0_0_15px_rgba(255,255,255,0.12)]">经验</span>
              <span className="text-indigo-500/60 mx-4 font-sans font-extralight">+</span>
              <span className="opacity-50 text-slate-400">知识</span>
            </h1>
          </div>

          {/* INNER BACKPLATE SVG: Triangle Interconnecting Paths with Flowing Particles */}
          <svg 
            className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <filter id="link-neon-glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3.5" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
              
              <linearGradient id="glow-link-left" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#6366f1" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#818cf8" stopOpacity="0.2" />
              </linearGradient>

              <linearGradient id="glow-link-right" x1="100%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#818cf8" stopOpacity="0.1" />
              </linearGradient>

              <radialGradient id="mesh-fill-grad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.14" />
                <stop offset="100%" stopColor="transparent" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Glowing central structural mesh filling */}
            <polygon 
              points={`${leftX},${leftY} ${rightX},${rightY} ${pinX},${pinY}`}
              fill="url(#mesh-fill-grad)"
              className="opacity-70 animate-pulse pointer-events-none"
              style={{ animationDuration: '6s' }}
            />

            {/* Dash lines showing particle stream vector flow */}
            {/* 1. Base Left (Experience) to Pinnacle (Wisdom): FLOW STREAM */}
            <path 
              d={`M ${leftX} ${leftY} L ${pinX} ${pinY}`}
              fill="none" 
              stroke="url(#glow-link-left)" 
              strokeWidth="2.8" 
              strokeDasharray="8 25" 
              className="flowing-link-line"
              filter="url(#link-neon-glow)"
            />

            {/* 2. Base Right (Knowledge) to Pinnacle (Wisdom): FLOW STREAM */}
            <path 
              d={`M ${rightX} ${rightY} L ${pinX} ${pinY}`}
              fill="none" 
              stroke="url(#glow-link-right)" 
              strokeWidth="2.5" 
              strokeDasharray="8 30" 
              className="flowing-link-line"
              filter="url(#link-neon-glow)"
            />

            {/* 3. Base Horizontal Ground Link (Muted) */}
            <line 
              x1={leftX} y1={leftY}
              x2={rightX} y2={rightY}
              stroke="rgba(99, 102, 241, 0.15)"
              strokeWidth="1.8"
              strokeDasharray="4 6"
            />

            {/* Additional flowing core signal markers using animationMotion */}
            <circle r="3.5" fill="#818cf8" className="shadow-[0_0_8px_#818cf8]">
              <animateMotion 
                path={`M ${leftX} ${leftY} L ${pinX} ${pinY}`} 
                dur="4s" 
                repeatCount="indefinite" 
              />
            </circle>
            <circle r="3" fill="#818cf8" className="shadow-[0_0_8px_#818cf8] opacity-60">
              <animateMotion 
                path={`M ${rightX} ${rightY} L ${pinX} ${pinY}`} 
                dur="5.5s" 
                repeatCount="indefinite" 
              />
            </circle>

            {/* Interactive Dynamic Micro-laser aligned with mouse cursor tracking */}
            <g className="opacity-[0.12] pointer-events-none">
              <line x1={mousePos.x} y1={mousePos.y} x2={pinX} y2={pinY} stroke="#818cf8" strokeWidth="1" strokeDasharray="2 4" />
              <line x1={mousePos.x} y1={mousePos.y} x2={leftX} y2={leftY} stroke="#818cf8" strokeWidth="1" strokeDasharray="2 4" />
              <line x1={mousePos.x} y1={mousePos.y} x2={rightX} y2={rightY} stroke="#818cf8" strokeWidth="1" strokeDasharray="2 4" />
            </g>
          </svg>

          {/* 
            =========================================
            ETHEREAL CENTER CORE INSIDE TRIANGLE CENTROID
            =========================================
          */}
          <motion.div
            style={{ left: `${centroidX}px`, top: `${centroidY}px` }}
            className="absolute z-25 pointer-events-auto -translate-x-1/2 -translate-y-1/2 flex flex-col items-center cursor-pointer group"
            onClick={runTrinityWarp}
            whileHover={{ scale: 1.05 }}
          >
            {/* Soft backdrop glow */}
            <div className="absolute w-[240px] h-[100px] bg-gradient-to-r from-indigo-500/5 via-indigo-600/10 to-indigo-500/5 blur-[45px] rounded-full group-hover:opacity-100 opacity-80 pointer-events-none animate-pulse" />
            <div className="absolute -inset-x-8 -inset-y-4 rounded-full border border-indigo-500/10 bg-[#02051260] backdrop-blur-[3px]" />

            <span className="text-4xl font-black tracking-[0.4em] text-transparent bg-clip-text bg-gradient-to-r from-indigo-100 via-indigo-200 to-indigo-300 select-none drop-shadow-[0_0_15px_rgba(99,102,241,0.2)] opacity-70 group-hover:opacity-100 transition-all duration-500 pl-[0.4em]">
              AIDA
            </span>
            <span className="text-[8px] font-mono tracking-[0.55em] text-indigo-300/60 select-none uppercase mt-1 pl-[0.55em]">
              COGNITIVE CORE
            </span>
          </motion.div>

          {/* 
            =========================================
            THREE SUSPENDED FLOATING SHEET CARDS
            =========================================
          */}
          
          {/* Card 1: PINNACLE - WISDOM (全域智慧决策) */}
          <motion.div
            style={{ 
              left: `${pinX}px`, 
              top: `${pinY}px`,
              transformStyle: 'preserve-3d',
              transform: 'translateZ(35px)' 
            }}
            animate={{ y: [0, -8, 0] }}
            transition={{
              repeat: Infinity,
              duration: 4.5,
              ease: "easeInOut",
              delay: 0
            }}
            className="absolute z-30 pointer-events-auto -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group/card"
          >
            {/* Ambient Spinning Orbit behind Card */}
            <div className="absolute w-40 h-40 rounded-full border border-dashed border-indigo-500/10 animate-spin pointer-events-none" style={{ animationDuration: '20s' }} />

            {/* Slate Sci-Fi Wisdom Card */}
            <div className="w-[270px] bg-[#020512fa] border border-indigo-950/60 hover:border-indigo-500/30 rounded-2xl p-4 shadow-[0_8px_32px_rgba(99,102,241,0.05)] backdrop-blur-xl transition-all duration-300">
              
              <div className="flex items-center justify-between border-b border-indigo-950/20 pb-1.5 mb-2">
                <span className="text-[9px] uppercase tracking-wider font-extrabold text-slate-400 font-mono flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-ping" />
                  WISDOM / 智慧
                </span>
                <span className="text-[7.5px] font-mono text-slate-500 font-bold">COGNITIVE COMPASS v1.0</span>
              </div>

              <div className="flex items-start gap-3">
                {/* Holographic Glowing Brain Badge */}
                <div className="relative w-12 h-12 flex items-center justify-center flex-shrink-0">
                  {/* Rotating outer light frame */}
                  <div className="absolute inset-0 rounded-xl border border-indigo-500/20 animate-[spin_10s_linear_infinite] group-hover/card:border-indigo-400/50 duration-700" />
                  <div className="absolute inset-1 rounded-lg bg-gradient-to-tr from-indigo-500/20 via-indigo-950/40 to-slate-900 border border-indigo-500/10 group-hover/card:border-indigo-400/30 flex items-center justify-center overflow-hidden shadow-[inset_0_1px_8px_rgba(99,102,241,0.2)]">
                    {/* Matrix tech dots */}
                    <div className="absolute inset-0 opacity-[0.12] bg-[linear-gradient(to_right,#818cf8_1px,transparent_1px),linear-gradient(to_bottom,#818cf8_1px,transparent_1px)] bg-[size:4px_4px]" />
                    <Brain className="w-5.5 h-5.5 text-indigo-400/60 absolute blur-[2px] animate-pulse" />
                    <Brain className="w-5.5 h-5.5 text-indigo-300 relative z-10 drop-shadow-[0_0_8px_rgba(129,140,248,0.55)] transform group-hover/card:scale-110 transition-transform duration-300" />
                  </div>
                  {/* Tech focal status dot */}
                  <div className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-indigo-400 ring-2 ring-[#020512]" />
                </div>

                <div className="flex-1 text-left">
                  <h4 className="text-xs font-bold text-slate-200">全域智慧决策</h4>
                  <p className="text-[8.5px] text-slate-400 mt-0.5 leading-relaxed">打通多维效能指标、自然语义与AI心智的终极中枢</p>
                  
                  <div className="space-y-1 mt-2">
                    <div className="flex justify-between items-center text-[7.5px] font-mono text-slate-400">
                      <span>ALIGNMENT WEIGHT:</span>
                      <span className="text-slate-300 font-bold">{telemetry.wisdomCoeff}</span>
                    </div>
                    {/* mini loading container */}
                    <div className="w-full h-1 bg-slate-900 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${telemetry.wisdomCoeff * 100}%` }} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Angle Brackets Decoration */}
              <div className="absolute top-1 left-2 text-indigo-500/15 font-mono text-[7px]">◱</div>
              <div className="absolute bottom-1 right-2 text-indigo-500/15 font-mono text-[7px]">◰</div>
            </div>
          </motion.div>

          {/* Card 2: BASE LEFT - EXPERIENCE (DORA 访谈) [ACTIVE ENTITY] */}
          <motion.div
            style={{ 
              left: `${leftX}px`, 
              top: `${leftY}px`,
              transformStyle: 'preserve-3d',
              transform: 'translateZ(35px)' 
            }}
            animate={{ y: [0, -8, 0] }}
            transition={{
              repeat: Infinity,
              duration: 4.5,
              ease: "easeInOut",
              delay: 1.5
            }}
            className="absolute z-30 pointer-events-auto -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group/card"
          >
            {/* Indigo pulse orbit behind active card */}
            <div className="absolute w-40 h-40 rounded-full border border-dashed border-indigo-500/15 animate-spin pointer-events-none" style={{ animationDuration: '14s', animationDirection: 'reverse' }} />
            
            {/* Clickable Indigo Active Card */}
            <div 
              onClick={runTrinityWarp}
              className="w-[270px] bg-[#020512fa] border-2 border-indigo-500/50 hover:border-indigo-400 rounded-2xl p-4 shadow-[0_12px_40px_rgba(99,102,241,0.15)] hover:shadow-[0_16px_48px_rgba(99,102,241,0.25)] backdrop-blur-xl transition-all duration-300 cursor-pointer text-left"
            >
              <div className="flex items-center justify-between border-b border-indigo-500/25 pb-1.5 mb-2">
                <span className="text-[9px] uppercase tracking-wider font-extrabold text-indigo-400 font-mono flex items-center gap-1.5 animate-pulse">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-ping" />
                  EXPERIENCE / 经验
                </span>
                <span className="text-[7.5px] font-mono text-indigo-350 font-extrabold bg-indigo-500/10 px-1.5 py-0.2 rounded border border-indigo-500/20">ACTIVE ➔</span>
              </div>

              <div className="flex items-start gap-3">
                {/* Holographic Glowing Fingerprint Badge */}
                <div className="relative w-12 h-12 flex items-center justify-center flex-shrink-0">
                  {/* Expanding ripples on hover */}
                  <div className="absolute inset-0 rounded-xl border border-indigo-400/10 group-hover/card:animate-ping" style={{ animationDuration: '3s' }} />
                  <div className="absolute inset-1 rounded-lg bg-gradient-to-tr from-indigo-500/25 via-indigo-950/40 to-slate-900 border border-indigo-400/30 group-hover/card:border-indigo-300/50 flex items-center justify-center overflow-hidden shadow-[inset_0_1px_8px_rgba(99,102,241,0.25)]">
                    {/* Laser scanning beam effect */}
                    <div className="absolute w-full h-[1.5px] bg-indigo-400/40 top-0 left-0 animate-[shimmer_2.5s_infinite_linear]" style={{ animationName: 'scanBeam' }} />
                    <style>{`
                      @keyframes scanBeam {
                        0% { top: -10%; }
                        50% { top: 110%; }
                        100% { top: -10%; }
                      }
                    `}</style>
                    <Fingerprint className="w-5.5 h-5.5 text-indigo-400/60 absolute blur-[2px] animate-pulse" />
                    <Fingerprint className="w-5.5 h-5.5 text-indigo-300 relative z-10 drop-shadow-[0_0_8px_rgba(129,140,248,0.55)] transform group-hover/card:scale-110 group-hover/card:rotate-6 transition-transform duration-300" />
                  </div>
                  {/* Pulsing focal glow */}
                  <div className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-indigo-455 ring-2 ring-[#020512] flex items-center justify-center">
                    <span className="w-full h-full rounded-full bg-indigo-400 animate-ping absolute" />
                  </div>
                </div>

                <div className="flex-1">
                  <h4 className="text-xs font-bold text-slate-100 flex items-center gap-1">
                    DORA 访谈
                    <span className="w-2 h-2 rounded-full bg-indigo-400 inline-block animate-pulse" />
                  </h4>
                  <p className="text-[8.5px] text-slate-300 mt-0.5 line-clamp-1">研发效能物理实证定性转定量决策流</p>
                  
                  <div className="mt-2.5 flex items-center justify-between bg-indigo-500/15 border border-indigo-500/30 rounded-lg px-2 py-1 text-indigo-200 font-mono text-[8px] tracking-wide group-hover/card:bg-indigo-500/25 transition-all">
                    <span>💡 点击启动全息流转舱</span>
                    <ChevronRight className="w-3 h-3 text-indigo-400 animate-bounce" />
                  </div>
                </div>
              </div>

              {/* Angle Brackets Decoration */}
              <div className="absolute top-1 left-2 text-indigo-500/25 font-mono text-[7px]">◱</div>
              <div className="absolute bottom-1 right-2 text-indigo-500/25 font-mono text-[7px]">◰</div>
            </div>
          </motion.div>

          {/* Card 3: BASE RIGHT - KNOWLEDGE (Wiki 大脑) [DISABLED / GRAYED-OUT] */}
          <motion.div
            style={{ 
              left: `${rightX}px`, 
              top: `${rightY}px`,
              transformStyle: 'preserve-3d',
              transform: 'translateZ(35px)' 
            }}
            animate={{ y: [0, -8, 0] }}
            transition={{
              repeat: Infinity,
              duration: 4.5,
              ease: "easeInOut",
              delay: 3.0
            }}
            className="absolute z-30 pointer-events-auto -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group/card"
          >
            {/* Muted Card Orbits */}
            <div className="absolute w-40 h-40 rounded-full border border-dashed border-slate-700/10 pointer-events-none" />

            {/* Offline locked card */}
            <div className="w-[270px] bg-[#02051288] border border-slate-800/60 rounded-2xl p-4 shadow-[0_4px_16px_rgba(0,0,0,0.4)] opacity-45 select-none relative text-left">
              
              {/* Shield/Locked Cover */}
              <div className="absolute inset-0 bg-[#02020a10] rounded-2xl backdrop-blur-[0.5px] pointer-events-none" />

              <div className="flex items-center justify-between border-b border-slate-800 pb-1.5 mb-2">
                <span className="text-[9px] uppercase tracking-wider font-extrabold text-slate-500 font-mono flex items-center gap-1.5">
                  <Lock className="w-2.5 h-2.5 text-slate-500" />
                  KNOWLEDGE / 知识
                </span>
                <span className="text-[7.5px] font-mono text-slate-600 font-bold">LOCK_MUTED</span>
              </div>

              <div className="flex items-start gap-3">
                {/* Holographic Glowing Database Badge */}
                <div className="relative w-12 h-12 flex items-center justify-center flex-shrink-0">
                  <div className="absolute inset-0 rounded-xl border border-slate-700/15 animate-[spin_15s_linear_infinite]" style={{ animationDirection: 'reverse' }} />
                  <div className="absolute inset-1 rounded-lg bg-gradient-to-tr from-slate-900 via-indigo-950/20 to-slate-950 border border-slate-800/80 flex items-center justify-center overflow-hidden shadow-[inset_0_1px_6px_rgba(255,255,255,0.03)]">
                    {/* Tiny dark grid accents */}
                    <div className="absolute inset-0 opacity-[0.05] bg-[radial-gradient(#fff_1px,transparent_1px)] bg-[size:5px_5px]" />
                    <Database className="w-5.5 h-5.5 text-slate-600/50 absolute blur-[1.5px]" />
                    <Database className="w-5.5 h-5.5 text-slate-500 relative z-10 transform group-hover/card:scale-110 transition-transform duration-300" />
                  </div>
                  {/* Micro padlock badge */}
                  <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-slate-950 border border-slate-800 flex items-center justify-center shadow-md">
                    <Lock className="w-2 h-2 text-slate-500" />
                  </div>
                </div>

                <div className="flex-1">
                  <h4 className="text-xs font-bold text-slate-400">Wiki 大脑</h4>
                  <p className="text-[8.5px] text-slate-500 mt-0.5 line-clamp-1">离线蓄能与自然语义映射分布式数据库</p>
                  
                  <div className="mt-2.5 py-1 text-slate-500 font-mono text-[7.5px] flex items-center gap-1 uppercase">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-600" />
                    <span>模型就绪对齐中 (暂未加载)</span>
                  </div>
                </div>
              </div>

              {/* Angle Brackets Decoration */}
              <div className="absolute top-1 left-2 text-slate-600/30 font-mono text-[7px]">◱</div>
              <div className="absolute bottom-1 right-2 text-slate-600/30 font-mono text-[7px]">◰</div>
            </div>
          </motion.div>

        </motion.div>
      </div>

      {/* 
        =========================================
        MINIMALIST FOOTER GLOW (Blended with Cosmic theme)
        =========================================
      */}
      <div className="z-30 w-full flex flex-col sm:flex-row justify-between items-center gap-2 pointer-events-auto mt-auto pt-4 border-t border-indigo-950/20">
        <div className="text-[10px] text-slate-500 font-mono flex items-center gap-2">
          <Activity className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
          <span>系统常数 μ = 1.618 (黄金分割均衡)</span>
        </div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.55 }}
          className="text-[10px] tracking-[0.2em] text-indigo-300 font-mono py-1 px-4 border border-indigo-950/20 rounded-full bg-[#05091a]/30 backdrop-blur-[1px] shadow-sm select-none"
        >
          TRINITY SPACE · 智慧黄金三角
        </motion.div>
      </div>

    </div>
  );
}

// Simple fallback helper component in case Lucide-React hasn't exported 'ShareIcon' on older environments
function ShareIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      {...props}
    >
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
      <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
    </svg>
  );
}
