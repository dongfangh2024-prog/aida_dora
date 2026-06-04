import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, Award, RotateCcw, ShieldCheck, RefreshCw, Zap, Disc, Target,
  Network, Cpu, Activity, Fingerprint, Layers
} from 'lucide-react';

interface GrandFinaleProps {
  onReturnToDashboard: () => void;
}

type StepType = 'GATHER' | 'WEAVE' | 'SOLIDIFY' | 'FINISH';

export default function GrandFinale({ onReturnToDashboard }: GrandFinaleProps) {
  const [currentStep, setCurrentStep] = useState<StepType>('GATHER');
  const [progressText, setProgressText] = useState('初始化融合引擎：主备对齐参数...');
  
  // 3D Rotation coordinates for mouse drag orientation
  const [rotate, setRotate] = useState({ x: 12, y: -18 });
  const [hoverTilt, setHoverTilt] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef<HTMLDivElement>(null);
  const prevMouse = useRef({ x: 0, y: 0 });

  // Handle mouse micro-gyroscope tilt calculation on hover
  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isDragging) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Normalized offsets: -0.5 to 0.5
    const normX = (x / rect.width) - 0.5;
    const normY = (y / rect.height) - 0.5;
    
    // Smooth 3D gyro tilt factor (max 18 degrees of tilt)
    setHoverTilt({
      x: -normY * 18,
      y: normX * 18
    });
  };

  const handleCardMouseLeave = () => {
    setHoverTilt({ x: 0, y: 0 });
    setIsDragging(false);
  };

  // Sequence timers for the 4 core phases
  useEffect(() => {
    // Phase 1 -> Phase 2 (2.2 seconds)
    const weaveTimer = setTimeout(() => {
      setCurrentStep('WEAVE');
      setProgressText('经验星子碰撞就绪！正在根据 DORA 多维测度算法织网 (Schema Matching)...');
    }, 2200);

    // Phase 2 -> Phase 3 (4.8 seconds)
    const solidifyTimer = setTimeout(() => {
      setCurrentStep('SOLIDIFY');
      setProgressText('拓扑经纬闭合！光流极光强扫中，正式执行本体固结规范审核...');
    }, 4800);

    // Phase 3 -> Phase 4 (7.2 seconds)
    const finishTimer = setTimeout(() => {
      setCurrentStep('FINISH');
      setProgressText('验证通过！“研发效能领域本体知识”已成功归档并注册资产。');
    }, 7200);

    return () => {
      clearTimeout(weaveTimer);
      clearTimeout(solidifyTimer);
      clearTimeout(finishTimer);
    };
  }, []);

  // Cycle secondary descriptions for heavy science fantasy immersive UI
  useEffect(() => {
    if (currentStep === 'GATHER') {
      const t = setTimeout(() => setProgressText('正在全息重组【高可用微服务熔断机制】局部断言...'), 1100);
      return () => clearTimeout(t);
    }
    if (currentStep === 'WEAVE') {
      const t1 = setTimeout(() => setProgressText('建立关系： 自愈算子(IsolateAction) ➔ 级联阻断器(CircuitBreaker)...'), 1300);
      const t2 = setTimeout(() => setProgressText('演算完成：织入 MTTR 改进概率对齐指标...'), 2400);
      return () => { clearTimeout(t1); clearTimeout(t2); };
    }
  }, [currentStep]);

  // Drag listeners
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    prevMouse.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const deltaX = e.clientX - prevMouse.current.x;
    const deltaY = e.clientY - prevMouse.current.y;
    setRotate(prev => ({
      x: prev.x - deltaY * 0.45,
      y: prev.y + deltaX * 0.45
    }));
    prevMouse.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Particles generator
  const initialParticles = Array.from({ length: 16 }).map((_, idx) => {
    const angle = (idx / 16) * Math.PI * 2;
    const starts = [
      { x: -380, y: -280 },
      { x: 380, y: -280 },
      { x: -380, y: 280 },
      { x: 380, y: 280 }
    ];
    const src = starts[idx % 4];
    return {
      id: idx,
      startX: src.x + (Math.random() - 0.5) * 60,
      startY: src.y + (Math.random() - 0.5) * 60,
      endX: Math.cos(angle) * 80 + (Math.random() - 0.5) * 20,
      endY: Math.sin(angle) * 80 + (Math.random() - 0.5) * 20,
      delay: (idx * 0.08)
    };
  });

  return (
    <div id="grand-finale-root" className="w-full min-h-[85vh] bg-grid-glow rounded-3xl border border-slate-200/80 p-8 flex flex-col justify-between items-center overflow-hidden relative shadow-sm bg-white">
      
      {/* Dynamic Laser scanner line */}
      {(currentStep === 'SOLIDIFY' || currentStep === 'WEAVE') && (
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-indigo-500 to-transparent animate-scanline z-30" />
      )}

      {/* Indigo glowing radial gradient background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-indigo-500/5 rounded-full blur-[140px] pointer-events-none" />

      {/* Top Header */}
      <div className="text-center z-10 max-w-2xl">
        <span className="text-[10px] font-mono tracking-[0.3em] text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-full border border-indigo-100 font-bold uppercase">
          Automated Ontology Synthesis Core
        </span>
        <h2 className="text-3xl font-extrabold text-slate-900 mt-4 tracking-tight">
          【 研发效能拓扑模型 】一键物化固结
        </h2>
        
        {/* Step Indicator Badges (AIDA style) */}
        <div className="flex items-center justify-center gap-2 md:gap-3 mt-6 flex-wrap">
          {(['GATHER', 'WEAVE', 'SOLIDIFY', 'FINISH'] as const).map((step, idx) => {
            const stepLabels = ['星子汇聚', 'Schema织网', '全息固化', '资产入库'];
            const isActive = currentStep === step;
            const isDone = 
              (currentStep === 'WEAVE' && idx < 1) ||
              (currentStep === 'SOLIDIFY' && idx < 2) ||
              (currentStep === 'FINISH' && idx < 3) ||
              currentStep === 'FINISH';

            return (
              <React.Fragment key={step}>
                <div className="flex items-center gap-1.5">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono font-bold transition-all duration-300 ${
                    isDone 
                      ? 'bg-indigo-600 text-white shadow-sm' 
                      : isActive 
                      ? 'bg-blue-500 text-white ring-4 ring-blue-100 animate-pulse'
                      : 'bg-slate-100 text-slate-400'
                  }`}>
                    {idx + 1}
                  </div>
                  <span className={`text-[11px] font-semibold ${
                    isActive ? 'text-indigo-600' : isDone ? 'text-slate-800' : 'text-slate-400'
                  }`}>
                    {stepLabels[idx]}
                  </span>
                </div>
                {idx < 3 && <div className={`w-4 md:w-6 h-[1.5px] ${isDone ? 'bg-indigo-400' : 'bg-slate-200'}`} />}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Central Visual Showcase */}
      <div className="w-full max-w-2xl h-[340px] flex items-center justify-center relative mt-4">
        
        {/* Phase 1: Particle Gathering */}
        {currentStep === 'GATHER' && (
          <div className="relative w-80 h-80 flex items-center justify-center">
            <div className="absolute w-12 h-12 bg-indigo-500/20 rounded-full blur-md animate-ping" />
            
            {initialParticles.map((pt) => (
              <motion.div
                key={pt.id}
                initial={{ x: pt.startX, y: pt.startY, scale: 0.2, opacity: 0 }}
                animate={{ x: pt.endX, y: pt.endY, scale: 1.3, opacity: 1 }}
                transition={{ 
                  duration: 1.7, 
                  delay: pt.delay, 
                  ease: [0.16, 1, 0.3, 1] 
                }}
                className="absolute w-2.5 h-2.5 rounded-full bg-indigo-600 shadow-[0_0_8px_rgba(53,81,216,0.6)]"
              />
            ))}
          </div>
        )}

        {/* Phase 2: Schema Webbing Lines */}
        {currentStep === 'WEAVE' && (
          <div className="relative w-80 h-80 flex items-center justify-center">
            <svg className="absolute inset-0 w-full h-full">
              {Array.from({ length: 14 }).map((_, i) => {
                const angle1 = (i / 14) * Math.PI * 2;
                const angle2 = ((i * 3) / 14) * Math.PI * 2;
                const x1 = 160 + Math.cos(angle1) * 80;
                const y1 = 160 + Math.sin(angle1) * 80;
                const x2 = 160 + Math.cos(angle2) * 80;
                const y2 = 160 + Math.sin(angle2) * 80;

                return (
                  <motion.line
                    key={i}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="#3551d8"
                    strokeWidth="2"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.7 }}
                    transition={{ duration: 1.4, delay: i * 0.1, ease: "easeOut" }}
                  />
                );
              })}
            </svg>

            {/* Glowing nodes popping */}
            {Array.from({ length: 10 }).map((_, i) => {
              const angle = (i / 10) * Math.PI * 2;
              const x = 160 + Math.cos(angle) * 80;
              const y = 160 + Math.sin(angle) * 80;

              return (
                <motion.div
                  key={i}
                  initial={{ scale: 0 }}
                  animate={{ scale: [0, 1.2, 1] }}
                  transition={{ delay: i * 0.12, duration: 0.45 }}
                  style={{ left: x - 6, top: y - 6 }}
                  className="absolute w-3 h-3 rounded-full bg-white border-2 border-indigo-600 shadow-[0_0_8px_rgba(53,81,216,0.8)]"
                />
              );
            })}
          </div>
        )}

        {/* Phase 3 & 4: Interactive 2.5D/3D dual polar solidified block */}
        {(currentStep === 'SOLIDIFY' || currentStep === 'FINISH') && (
          <div 
            ref={dragRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleCardMouseLeave}
            className="w-[480px] h-full flex flex-col justify-center items-center cursor-grab active:cursor-grabbing select-none"
            style={{ perspective: 1200 }}
          >
            {/* 3D Premium Holographic Card with transform-3d properties */}
            <motion.div
              onMouseMove={handleCardMouseMove}
              style={{
                transformStyle: 'preserve-3d',
                rotateX: rotate.x + hoverTilt.x,
                rotateY: rotate.y + hoverTilt.y,
                transition: isDragging ? 'none' : 'transform 0.2s cubic-bezier(0.25, 0.8, 0.25, 1)',
              }}
              animate={(!isDragging && hoverTilt.x === 0 && hoverTilt.y === 0) ? {
                rotateY: [rotate.y, rotate.y + 12, rotate.y],
                rotateX: [rotate.x, rotate.x + 4, rotate.x]
              } : {}}
              transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-[340px] h-[210px] rounded-[24px] bg-[#020512ee] border-2 border-indigo-500/30 p-5 flex flex-col justify-between shadow-[0_24px_60px_rgba(31,41,88,0.45)] overflow-hidden"
            >
              {/* Backing structural glow layer to enhance depth perception */}
              <div 
                className="absolute inset-0 bg-[#060a1f] opacity-80 rounded-2xl pointer-events-none" 
                style={{ transform: 'translateZ(-10px)' }} 
              />
              <div 
                className="absolute inset-0 opacity-[0.12] pointer-events-none bg-grid-glow bg-[size:15px_15px]" 
                style={{ transform: 'translateZ(-5px)' }} 
              />
              <div 
                className="absolute -inset-0.5 rounded-2xl border border-indigo-400/20 blur-[2px] pointer-events-none" 
                style={{ transform: 'translateZ(-2px)' }} 
              />

              {/* CARD HEADER - translateZ(35px) */}
              <div className="flex justify-between items-start z-10" style={{ transform: 'translateZ(35px)', transformStyle: 'preserve-3d' }}>
                <div>
                  <span className="text-[9px] font-mono tracking-widest text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded uppercase font-extrabold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    ONTOLOGY SOLIDIFIED
                  </span>
                  <h4 className="text-sm font-extrabold text-white mt-1.5 font-sans tracking-tight">
                    研发效能决策三维本体
                  </h4>
                </div>
                <Disc className="w-5 h-5 text-indigo-400 animate-spin" style={{ animationDuration: '6s' }} />
              </div>

              {/* DYNAMIC OPTIMIZED NETWORK EDGES - translateZ(25px) & NODES - translateZ(55px) */}
              <div 
                className="absolute inset-0 flex items-center justify-center pointer-events-none z-0"
                style={{ transform: 'translateZ(25px)', transformStyle: 'preserve-3d' }}
              >
                <svg className="w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                  {/* SVG Definitions for gradients and drop/glow filters */}
                  <defs>
                    <linearGradient id="link-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.2" />
                    </linearGradient>
                    <linearGradient id="link-grad-2" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.2" />
                    </linearGradient>
                    <linearGradient id="link-grad-3" x1="100%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#ec4899" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#ef4444" stopOpacity="0.2" />
                    </linearGradient>
                    <filter id="glow-edge">
                      <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
                      <feMerge>
                        <feMergeNode in="coloredBlur"/>
                        <feMergeNode in="SourceGraphic"/>
                      </feMerge>
                    </filter>
                  </defs>

                  {/* Logical Network Connection Paths with clean curvy Bezier lines */}
                  {/* Root Node: (170, 105) */}
                  {/* Left node (Metrics): (80, 75) */}
                  {/* Right node (Action): (260, 70) */}
                  {/* Bottom node (Isolator): (220, 145) */}
                  {/* Top-Right sub-node (Impact): (270, 115) */}

                  {/* Draw clear curved relation edges */}
                  <path 
                    d="M 170 105 Q 120 70 80 75" 
                    fill="none" 
                    stroke="url(#link-grad-1)" 
                    strokeWidth="1.8" 
                    strokeDasharray="4,4" 
                    filter="url(#glow-edge)"
                  />
                  <path 
                    d="M 170 105 Q 220 75 260 70" 
                    fill="none" 
                    stroke="url(#link-grad-2)" 
                    strokeWidth="1.8" 
                    strokeDasharray="4,4"
                    filter="url(#glow-edge)"
                  />
                  <path 
                    d="M 170 105 Q 200 130 220 145" 
                    fill="none" 
                    stroke="url(#link-grad-3)" 
                    strokeWidth="1.8" 
                    filter="url(#glow-edge)"
                  />
                  <path 
                    d="M 260 70 L 270 115" 
                    fill="none" 
                    stroke="#0ea5e9" 
                    strokeWidth="1.2" 
                    strokeDasharray="2,3" 
                  />
                  <path 
                    d="M 80 75 L 220 145" 
                    fill="none" 
                    stroke="#10b981" 
                    strokeWidth="1.2" 
                    strokeDasharray="3,3" 
                    opacity="0.4"
                  />

                  {/* Active flow animations traveling along the main vectors */}
                  <circle r="3" fill="#60a5fa">
                    <animateMotion 
                      path="M 170 105 Q 120 70 80 75" 
                      dur="2.5s" 
                      repeatCount="indefinite" 
                    />
                  </circle>
                  <circle r="3" fill="#22d3ee">
                    <animateMotion 
                      path="M 170 105 Q 220 75 260 70" 
                      dur="3s" 
                      repeatCount="indefinite" 
                    />
                  </circle>
                </svg>

                {/* Relational logic text tag floating mid-layer */}
                <div 
                  className="absolute left-[38%] top-[55%] text-[7px] font-mono font-bold tracking-wider bg-indigo-950/90 text-indigo-300 border border-indigo-500/30 px-1.5 py-0.5 rounded shadow-[0_0_8px_rgba(99,102,241,0.2)]"
                  style={{ transform: 'translateZ(15px)' }}
                >
                  DENSE TRACE
                </div>
              </div>

              {/* INDIVIDUAL HIGH-TOUCH VERTEX NODES - translateZ(55px) */}
              <div 
                className="absolute inset-0 pointer-events-none" 
                style={{ transform: 'translateZ(55px)', transformStyle: 'preserve-3d' }}
              >
                {/* 1. Root Core Node (Middle): (170, 105) */}
                <div className="absolute left-[170px] top-[105px] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                  <div className="w-5 h-5 rounded-full bg-indigo-500/20 border border-indigo-400 flex items-center justify-center shadow-[0_0_12px_#6366f1] animate-pulse">
                    <div className="w-2 h-2 rounded-full bg-indigo-400" />
                  </div>
                  <span className="text-[7.5px] font-mono font-bold text-indigo-200 mt-1 whitespace-nowrap bg-slate-950/70 border border-indigo-550/30 px-1 py-0.2 rounded leading-none">
                    DORA_ROOT
                  </span>
                </div>

                {/* 2. Left Metrics Node: (80, 75) */}
                <div className="absolute left-[80px] top-[75px] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                  <div className="w-4.5 h-4.5 rounded-full bg-amber-500/10 border border-amber-500/40 flex items-center justify-center">
                    <Activity className="w-2.5 h-2.5 text-amber-400" />
                  </div>
                  <span className="text-[7px] font-mono text-slate-400 mt-1 whitespace-nowrap leading-none">
                    METRIC_DMT
                  </span>
                </div>

                {/* 3. Right Action Node: (260, 70) */}
                <div className="absolute left-[260px] top-[70px] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                  <div className="w-4.5 h-4.5 rounded-full bg-emerald-500/10 border border-emerald-500/40 flex items-center justify-center">
                    <Cpu className="w-2.5 h-2.5 text-emerald-400 animate-pulse" />
                  </div>
                  <span className="text-[7px] font-mono text-slate-400 mt-1 whitespace-nowrap leading-none">
                    AUTO_HEAL
                  </span>
                </div>

                {/* 4. Bottom Isolator Node: (220, 145) */}
                <div className="absolute left-[220px] top-[145px] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                  <div className="w-4.5 h-4.5 rounded-full bg-cyan-500/10 border border-cyan-500/40 flex items-center justify-center">
                    <Target className="w-2.5 h-2.5 text-cyan-400" />
                  </div>
                  <span className="text-[7px] font-mono text-slate-400 mt-1 whitespace-nowrap leading-none">
                    ISOLATOR_OBJ
                  </span>
                </div>
              </div>

              {/* CARD FOOTER METRICS INFO - translateZ(40px) */}
              <div 
                className="flex justify-between items-center z-10" 
                style={{ transform: 'translateZ(40px)', transformStyle: 'preserve-3d' }}
              >
                <div className="flex flex-col text-left">
                  <span className="text-[8px] font-mono text-indigo-300 font-extrabold tracking-wider leading-none">
                    ENTITIES: 12  ·  PREDICATES: 36
                  </span>
                  <span className="text-[6.5px] font-mono text-slate-500 mt-0.5 font-bold uppercase leading-none">
                    MAPPING CONFIDENCE: 98.2% (GTS_VERIFIED)
                  </span>
                </div>

                <div className="flex items-center gap-1 text-[7.5px] text-slate-400 font-mono font-semibold uppercase bg-indigo-950/60 border border-indigo-500/25 px-2 py-0.5 rounded">
                  <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-ping" />
                  <span>3D HOLO</span>
                </div>
              </div>

              {/* Brackets indicator on corners */}
              <div className="absolute top-2 left-2 text-indigo-500/30 font-mono text-[8px] pointer-events-none">◱</div>
              <div className="absolute top-2 right-2 text-indigo-500/30 font-mono text-[8px] pointer-events-none">◲</div>
              <div className="absolute bottom-2 left-2 text-indigo-500/30 font-mono text-[8px] pointer-events-none">◳</div>
              <div className="absolute bottom-2 right-2 text-indigo-500/30 font-mono text-[8px] pointer-events-none">◰</div>
            </motion.div>
          </div>
        )}

      </div>

      {/* Bottom metrics section */}
      <div className="w-full flex flex-col items-center z-10">
        
        {/* Status text */}
        <div className="text-center mb-6">
          <p className="text-[11.5px] font-mono text-indigo-600 font-bold tracking-wide flex items-center justify-center gap-1.5">
            <RefreshCw className="w-3.5 h-3.5 animate-spin text-indigo-500" />
            {progressText}
          </p>
        </div>

        {/* Phase 4 Action buttons and AIDA Standard Callouts */}
        <AnimatePresence>
          {currentStep === 'FINISH' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="flex flex-col items-center gap-6 w-full max-w-lg"
            >
              {/* Callout Success */}
              <div className="callout callout-success w-full text-left flex items-start gap-3 shadow-xs">
                <ShieldCheck className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                <div>
                  <h5 className="font-bold text-xs text-emerald-900 leading-none">本地自愈与敏捷因子萃取规则已存档完毕</h5>
                  <p className="text-[11px] text-emerald-800 mt-1 leading-relaxed">
                    本领域知识工程已通过 GTS 控制模型和因果双循环自动审计。相关指标归档入册，可在效能总网架中直接发起下钻。
                  </p>
                </div>
              </div>

              {/* GTS Registry Award container */}
              <div className="bg-white border-2 border-emerald-100 rounded-xl px-6 py-4 flex items-center gap-4 shadow-sm w-full">
                <div className="w-10 h-10 rounded-full bg-emerald-50 border border-emerald-300 flex items-center justify-center text-emerald-650 flex-shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <span className="text-[10px] font-mono font-bold text-emerald-700 block tracking-wider uppercase leading-none mb-1">GTS INTEL CORE ARCHISTRY</span>
                  <span className="text-xs text-slate-500 font-sans block">
                    经验图谱资产已完美沉淀至 <strong>GTS 智算内核控制中枢</strong>。
                  </span>
                </div>
              </div>

              {/* Primary Action Button */}
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={onReturnToDashboard}
                className="btn btn-primary px-10 py-3 text-xs tracking-wider uppercase font-semibold text-white bg-indigo-600 shadow-sm"
              >
                授权归档 · 返回本体大盘
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

      </div>

    </div>
  );
}
