import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Ontology } from '../types';
import { Layers, ChevronRight, Lock, AlertCircle, Eye, Disc } from 'lucide-react';

interface OntologyDashboardProps {
  ontologies: Ontology[];
  onSelectOntology: (id: string) => void;
}

export default function OntologyDashboard({ ontologies, onSelectOntology }: OntologyDashboardProps) {
  // Store expanding state for dramatic 3D scale up & dissolve sequence
  const [clickedId, setClickedId] = useState<string | null>(null);

  const handleCardClick = (id: string) => {
    setClickedId(id);
    // Standard beautiful timeout for the animation sequence to run
    setTimeout(() => {
      onSelectOntology(id);
    }, 750);
  };

  return (
    <div id="ontology-dashboard-root" className="w-full py-4 max-w-7xl mx-auto">
      
      {/* Top breadcrumb and general metrics */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-10">
        <div>
          <span className="text-[10px] uppercase tracking-[0.25em] font-mono text-indigo-600 bg-indigo-50 border border-indigo-200/50 px-2.5 py-1 rounded-md font-semibold">
            GTS Deep Insights Engine · Ontology Matrix
          </span>
          <h2 className="text-3xl font-extrabold font-sans text-slate-930 mt-3 flex items-center gap-2 tracking-tight">
            领域本体大盘 <span className="text-[11px] font-mono font-normal text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-full border border-indigo-100">Live Registry</span>
          </h2>
          <p className="text-slate-500 text-xs md:text-sm mt-1.5 max-w-xl">
            查看目前已固化落入各业务领域（软件工程与 IT 资产）的拓扑本体列表。选择已发布的本体，即可下钻至其细分 DORA 决策树。
          </p>
        </div>

        {/* Dense tabular figures */}
        <div className="flex items-center gap-4">
          <div className="bg-white border border-slate-200/80 px-4 py-2.5 rounded-xl text-left shadow-sm min-w-[120px]">
            <div className="text-[9px] text-slate-400 font-mono font-semibold uppercase">已发布本体数</div>
            <div className="text-xl font-bold text-indigo-600 font-sans mt-0.5 tabular-nums">2 / 4</div>
          </div>
          <div className="bg-white border border-slate-200/80 px-4 py-2.5 rounded-xl text-left shadow-sm min-w-[120px]">
            <div className="text-[9px] text-slate-400 font-mono font-semibold uppercase">已萃取决策链</div>
            <div className="text-xl font-bold text-slate-850 font-sans mt-0.5 tabular-nums">12 Cases</div>
          </div>
        </div>
      </div>

      {/* Grid view of 4 items with non-linear transitions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative" style={{ perspective: 1200 }}>
        {ontologies.map((ontology, idx) => {
          const isPublished = ontology.isPublished;
          const isSelected = clickedId === ontology.id;
          const isAnyClicked = clickedId !== null;

          // Compute custom class name presets based on state
          const cardClass = !isPublished
            ? 'premium-card-disabled'
            : isSelected
            ? 'premium-card-active shadow-[0_20px_40px_rgba(53,81,216,0.15)] ring-2 ring-indigo-500/10'
            : 'premium-card hover:border-indigo-400 cursor-pointer';

          return (
            <motion.div
              key={ontology.id}
              onClick={() => {
                if (isPublished && !isAnyClicked) {
                  handleCardClick(ontology.id);
                }
              }}
              initial={{ opacity: 0, y: 24 }}
              animate={
                isAnyClicked
                  ? isSelected
                    ? {
                        scale: 1.08,
                        rotateX: 6,
                        y: -12,
                        opacity: [1, 0.9, 0], // Smooth dissolve fade-out effect at the end
                        z: 80,
                        filter: 'blur(3px)' // Disolving bloom effect
                      }
                    : {
                        opacity: 0,
                        y: 50, // drop down and fade away
                        scale: 0.92,
                        filter: 'blur(1px)'
                      }
                  : { opacity: 1, y: 0 }
              }
              transition={{
                duration: isAnyClicked ? 0.7 : 0.55,
                delay: isAnyClicked ? 0 : idx * 0.08,
                ease: [0.25, 1, 0.5, 1] // strict non-linear easing
              }}
              style={{ transformStyle: 'preserve-3d' }}
              className={`relative flex flex-col justify-between p-6 min-h-[250px] overflow-hidden ${cardClass}`}
            >
              {/* Subtle top indicator bar */}
              {isPublished && (
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-indigo-600 to-indigo-500" />
              )}

              {/* Title and Badge Metadata */}
              <div>
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <div className={`p-2.5 rounded-lg border ${
                      isPublished 
                        ? 'bg-indigo-50 border-indigo-100 text-indigo-600' 
                        : 'bg-slate-100 border-slate-200 text-slate-400'
                    }`}>
                      <Layers className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[9px] font-mono font-bold text-indigo-500 uppercase">
                        {ontology.code}
                      </span>
                      <h3 className="text-lg font-bold text-slate-900 mt-0.5 tracking-tight">
                        {ontology.name}
                      </h3>
                    </div>
                  </div>

                  {/* High contrast badges */}
                  {isPublished ? (
                    <span className="flex items-center gap-1 text-[10px] font-mono font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-full border border-indigo-100">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
                      运行中 (活跃)
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-[10px] font-mono text-slate-400 bg-slate-100 px-2.5 py-1 rounded-full border border-slate-200">
                      <Lock className="w-3.5 h-3.5 text-slate-400" />
                      已锁闭 (未发布)
                    </span>
                  )}
                </div>

                {/* Subtext */}
                <p className="text-slate-600 text-xs md:text-sm mt-4 leading-relaxed line-clamp-3">
                  {ontology.description}
                </p>
              </div>

              {/* Bottom statistics */}
              <div className="pt-4 border-t border-slate-100/80 flex justify-between items-center -mx-6 -mb-6 px-6 py-4 bg-slate-50/50 rounded-b-2xl">
                <div className="flex items-center gap-2">
                  <span className="text-slate-800 text-sm font-bold font-mono tabular-nums bg-white border border-slate-200 px-2 py-0.5 rounded shadow-sm">
                    {ontology.decisionPointsCount}
                  </span>
                  <span className="text-slate-500 text-xs">下级核心决策点构成</span>
                </div>

                {isPublished ? (
                  <span className="text-xs text-indigo-600 font-semibold flex items-center font-sans gap-0.5 group-hover:text-indigo-800">
                    下钻决策看板
                    <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                ) : (
                  <span className="text-xs text-slate-400 font-mono">
                    需要 DORA 经验织回后可解锁
                  </span>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* AIDA Standards Alert callout */}
      <div className="mt-8 callout callout-info">
        <AlertCircle className="w-4 h-4 text-indigo-600 flex-shrink-0" />
        <div className="text-xs text-indigo-900 leading-relaxed font-sans">
          <strong>系统指引：</strong>由于组织研发经验模型未注入，“组织治理架构本体”与“云原生架构本体”目前呈现暗哑关闭状态（由 DORA 探针判定）。请优先点击最亮闪的 <strong>[研发效能拓扑本体]</strong> 开始萃取攻坚。
        </div>
      </div>

    </div>
  );
}
