import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { DecisionPoint, Ontology } from '../types';
import { 
  ArrowLeft, Plus, Trash2, Zap, Play, CheckCircle2, Circle, AlertTriangle, Cpu, Network, Sparkles 
} from 'lucide-react';

interface DecisionPointsBoardProps {
  ontology: Ontology;
  decisionPoints: DecisionPoint[];
  onBack: () => void;
  onAdd: (name: string, desc: string, priority: 'HIGH' | 'MEDIUM' | 'LOW', metric: string) => void;
  onDelete: (id: string) => void;
  onSelectDecisionPoint: (dp: DecisionPoint) => void;
  onGenerateOntology: () => void;
}

export default function DecisionPointsBoard({
  ontology,
  decisionPoints,
  onBack,
  onAdd,
  onDelete,
  onSelectDecisionPoint,
  onGenerateOntology
}: DecisionPointsBoardProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newPriority, setNewPriority] = useState<'HIGH' | 'MEDIUM' | 'LOW'>('MEDIUM');
  const [newMetric, setNewMetric] = useState('部署频率 (Deployment Frequency)');

  // Filter current decision points
  const currentDPs = decisionPoints.filter(dp => dp.ontologyId === ontology.id);
  const completedCount = currentDPs.filter(dp => dp.isCompleted).length;
  const isAllCompleted = currentDPs.length > 0 && completedCount === currentDPs.length;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    onAdd(newName, newDesc || '组织隐性决策高可用架构改进规约。', newPriority, newMetric);
    setNewName('');
    setNewDesc('');
    setShowAddForm(false);
  };

  return (
    <div id="decision-board-root" className="w-full py-4 min-h-[82vh] flex flex-col justify-between max-w-7xl mx-auto">
      
      {/* Top Breadcrumb Navigation */}
      <div>
        <div className="flex items-center gap-3 mb-6">
          <motion.button
            whileHover={{ scale: 1.05, x: -3 }}
            whileTap={{ scale: 0.95 }}
            onClick={onBack}
            className="flex items-center gap-1.5 py-1.5 px-3 rounded-lg bg-white border border-slate-200/80 text-slate-600 text-xs font-mono font-medium cursor-pointer hover:text-slate-900 shadow-sm"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            返回大盘
          </motion.button>
          <span className="text-slate-350 font-mono">/</span>
          <span className="text-xs font-mono text-indigo-700 font-semibold bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-100 uppercase tracking-wider">
            {ontology.code}
          </span>
        </div>

        {/* Double Column Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Metadata specs & circular ring */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            
            {/* Header Description & Progress Circle */}
            <div className="bg-white border border-slate-200/80 rounded-2xl p-6 relative overflow-hidden shadow-sm">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-indigo-600 to-indigo-700" />
              
              <span className="text-[10px] font-mono tracking-widest text-indigo-500 font-semibold block uppercase">Ontology Sub-matrix</span>
              <h2 className="text-xl font-extrabold text-slate-900 mt-2 tracking-tight flex items-center gap-2">
                <Cpu className="w-5 h-5 text-indigo-600" />
                {ontology.name}
              </h2>
              <p className="text-slate-500 text-xs md:text-sm mt-3 leading-relaxed">
                {ontology.description}
              </p>

              {/* Gorgeous Dial Circle Progress Indicator */}
              <div className="mt-8 flex flex-col items-center justify-center p-4 rounded-xl bg-slate-50 border border-slate-100">
                <div className="relative w-36 h-36 flex items-center justify-center">
                  
                  {/* Progress Arc */}
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="72"
                      cy="72"
                      r="60"
                      className="stroke-slate-200"
                      strokeWidth="5"
                      fill="transparent"
                    />
                    <motion.circle
                      cx="72"
                      cy="72"
                      r="60"
                      className="stroke-[var(--c-brand)]"
                      strokeWidth="7"
                      fill="transparent"
                      strokeDasharray="376.8"
                      initial={{ strokeDashoffset: 376.8 }}
                      animate={{ strokeDashoffset: 376.8 - (376.8 * completedCount) / currentDPs.length }}
                      transition={{ duration: 1.1, ease: "easeOut" }}
                      strokeLinecap="round"
                    />
                  </svg>
                  
                  {/* Central Statistics Display */}
                  <div className="absolute flex flex-col items-center">
                    <span className="text-3xl font-extrabold font-mono text-slate-900 tracking-tight tabular-nums">
                      {Math.round((completedCount / currentDPs.length) * 100) || 0}%
                    </span>
                    <span className="text-[9px] font-mono font-bold text-slate-400 tracking-wider uppercase mt-1">
                      汇聚进度 ({completedCount}/{currentDPs.length})
                    </span>
                  </div>
                </div>

                {isAllCompleted ? (
                  <div className="mt-4 text-[11px] font-semibold text-indigo-700 flex items-center gap-1.5 bg-indigo-50 px-3 py-1.5 rounded-full border border-indigo-100 animate-pulse">
                    <Sparkles className="w-3.5 h-3.5" />
                    因果逻辑链路全部激活!
                  </div>
                ) : (
                  <div className="mt-4 text-[10px] text-slate-500 text-center flex items-center gap-1 bg-white border border-slate-200 px-3 py-1.5 rounded-full shadow-sm">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
                    <span>尚有 <strong>{currentDPs.length - completedCount}</strong> 项未萃取，暂时无法固化</span>
                  </div>
                )}
              </div>
            </div>

            {/* Topology route graph logic */}
            <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm">
              <h3 className="text-[10px] font-mono font-bold text-slate-400 tracking-widest uppercase flex items-center gap-2 mb-5">
                <Network className="w-3.5 h-3.5 text-indigo-500" />
                DORA 逻辑链拓扑流
              </h3>

              <div className="space-y-4">
                {currentDPs.map((dp, i) => {
                  const nextDp = currentDPs[i + 1];
                  const hasLink = dp.isCompleted && nextDp?.isCompleted;

                  return (
                    <div key={dp.id} className="relative">
                      <div className="flex items-center gap-3">
                        <div className={`w-3 h-3 rounded-full z-10 flex-shrink-0 transition-transform ${
                          dp.isCompleted 
                            ? 'bg-indigo-600 ring-4 ring-indigo-100 scale-110 shadow-sm' 
                            : 'bg-slate-300 animate-pulse'
                        }`} />
                        <span className={`text-xs truncate max-w-[210px] font-sans ${
                          dp.isCompleted ? 'text-slate-800 font-semibold text-[13px]' : 'text-slate-400'
                        }`}>
                          {dp.name}
                        </span>
                      </div>
                      
                      {/* Flowing particle link design */}
                      {i < currentDPs.length - 1 && (
                        <div className="pl-1.5 py-1.5">
                          <svg className="w-4 h-6">
                            <line
                              x1="4"
                              y1="0"
                              x2="4"
                              y2="24"
                              stroke={hasLink ? '#3551d8' : '#e2e8f0'}
                              strokeWidth={hasLink ? '2.5' : '1.5'}
                              strokeDasharray={hasLink ? undefined : '3,3'}
                            />
                            {hasLink && (
                              <circle cx="4" cy="12" r="2" fill="#3551d8">
                                <animate
                                  attributeName="cy"
                                  values="0;24;0"
                                  dur="2.5s"
                                  repeatCount="indefinite"
                                />
                              </circle>
                            )}
                          </svg>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Interaction Cards Board */}
          <div className="lg:col-span-8 flex flex-col gap-4">
            
            {/* Top Controllers Bar */}
            <div className="flex justify-between items-center bg-white border border-slate-200/80 p-4 rounded-xl shadow-sm">
              <span className="text-xs font-mono text-slate-500 font-medium">
                本领域下共有 <strong className="text-indigo-600 font-mono tabular-nums">{currentDPs.length}</strong> 个业务隐性因果决策待定点
              </span>

              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setShowAddForm(!showAddForm)}
                className="flex items-center gap-1 bg-[var(--c-brand)] hover:bg-[var(--c-brand-hover)] text-white font-sans text-xs font-semibold px-4 py-2 rounded-lg cursor-pointer shadow-sm"
              >
                <Plus className="w-4 h-4" />
                新增决策点
              </motion.button>
            </div>

            {/* Insertion Form using fluid scale effects */}
            <AnimatePresence>
              {showAddForm && (
                <motion.form
                  initial={{ height: 0, opacity: 0, y: -15 }}
                  animate={{ height: 'auto', opacity: 1, y: 0 }}
                  exit={{ height: 0, opacity: 0, y: -15 }}
                  transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
                  onSubmit={handleSubmit}
                  className="bg-white rounded-xl p-6 border-2 border-dashed border-indigo-200 hover:border-indigo-400 relative overflow-hidden flex flex-col gap-4 shadow-sm"
                >
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-400 to-indigo-600" />
                  
                  <h4 className="text-xs font-mono font-bold text-indigo-700 flex items-center gap-1.5 uppercase">
                    <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
                    构建新决策点 DORA 探针草录
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] text-slate-400 mb-1.5 font-mono font-bold uppercase">Decision name · 决策点名称</label>
                      <input
                        type="text"
                        value={newName}
                        onChange={(e) => setNewName(e.target.value)}
                        placeholder="例如: 核心网关容灾重试路由控制"
                        className="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-indigo-500 focus:bg-white focus:outline-none rounded-lg px-3 py-2 text-xs md:text-sm text-slate-800 transition-all font-sans"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-slate-400 mb-1.5 font-mono font-bold uppercase">DORA improvement TARGET · 效能目标</label>
                      <select
                        value={newMetric}
                        onChange={(e) => setNewMetric(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:bg-white focus:outline-none rounded-lg px-3 py-2 text-xs text-slate-700 transition-all font-sans"
                      >
                        <option value="变更前置时间 (Lead Time for Changes)">变更前置时间 (Lead Time for Changes)</option>
                        <option value="变更失败率 (Change Failure Rate)">变更失败率 (Change Failure Rate)</option>
                        <option value="服务恢复时间 (Time to Restore Service - MTTR)">服务恢复时间 (Time to Restore Service - MTTR)</option>
                        <option value="部署频率 (Deployment Frequency)">部署频率 (Deployment Frequency)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1.5 font-mono font-bold uppercase">Context description · 故障规因与断定场景</label>
                    <textarea
                      value={newDesc}
                      onChange={(e) => setNewDesc(e.target.value)}
                      placeholder="粗略描述应对痛点（例如，主系统流量遭遇异常波峰时，如何快速执行多源限流降级及非核心应用挂起决策）..."
                      rows={2}
                      className="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-indigo-500 focus:bg-white focus:outline-none rounded-lg px-3 py-2 text-xs md:text-sm text-slate-800 resize-none transition-all font-sans"
                    />
                  </div>

                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 pt-3 border-t border-slate-100">
                    <div className="flex items-center">
                      <label className="text-[11px] text-slate-400 font-mono font-bold mr-2 uppercase">Priority · 优先级:</label>
                      {(['HIGH', 'MEDIUM', 'LOW'] as const).map((pri) => (
                        <button
                          key={pri}
                          type="button"
                          onClick={() => setNewPriority(pri)}
                          className={`text-[10px] font-mono px-2.5 py-1 rounded-md border mr-1.5 transition-all cursor-pointer font-bold ${
                            newPriority === pri
                              ? 'bg-indigo-50 border-indigo-300 text-indigo-700 shadow-sm'
                              : 'bg-white border-slate-200 text-slate-400 hover:text-slate-600'
                          }`}
                        >
                          {pri}
                        </button>
                      ))}
                    </div>

                    <div className="flex gap-2 self-end">
                      <button
                        type="button"
                        onClick={() => setShowAddForm(false)}
                        className="px-3 py-1.5 rounded-lg bg-white text-slate-500 border border-slate-200 text-xs hover:bg-slate-50 cursor-pointer"
                      >
                        取消
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-1.5 rounded-lg bg-indigo-600 text-white font-semibold text-xs hover:bg-indigo-700 cursor-pointer shadow-sm"
                      >
                        确认草图注入
                      </button>
                    </div>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>

            {/* List block of decision points */}
            <div className="space-y-4">
              <AnimatePresence mode="popLayout">
                {currentDPs.map((dp, idx) => {
                  return (
                    <motion.div
                      key={dp.id}
                      layout="position"
                      initial={{ scale: 0.94, opacity: 0, y: 15 }}
                      animate={{ scale: 1, opacity: 1, y: 0 }}
                      exit={{ 
                        scale: 0.85, 
                        opacity: 0, 
                        filter: 'blur(8px)',
                        transition: { duration: 0.4 } 
                      }}
                      className={`relative rounded-xl border p-5 ${
                        dp.isCompleted 
                          ? 'bg-white border-indigo-200/80 hover:border-indigo-400 shadow-sm'
                          : 'bg-white border-slate-200/80 hover:border-slate-300 shadow-xs'
                      } flex flex-col justify-between group overflow-hidden transition-all duration-300 min-h-[140px]`}
                    >
                      {/* Active green edge line */}
                      {dp.isCompleted && (
                        <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-indigo-600" />
                      )}

                      {/* Trash bin action button */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onDelete(dp.id);
                        }}
                        className="absolute right-4 top-4 p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors z-10 cursor-pointer"
                        title="删除该决策点"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>

                      {/* Card Content details */}
                      <div className="pr-8">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[10px] font-mono font-bold bg-slate-100 text-slate-500 px-2.5 py-0.5 rounded border border-slate-200">
                            {dp.category}
                          </span>
                          <span className={`text-[9.5px] font-mono font-bold px-2 py-0.5 rounded ${
                            dp.priority === 'HIGH' 
                              ? 'bg-red-50 text-red-700 border border-red-200'
                              : dp.priority === 'MEDIUM'
                              ? 'bg-blue-50 text-blue-700 border border-blue-200'
                              : 'bg-slate-50 text-slate-400 border border-slate-200'
                          }`}>
                            PRIORITY: {dp.priority}
                          </span>
                        </div>

                        <h4 className="text-base font-extrabold text-slate-900 mt-2.5 flex items-center gap-2 font-sans">
                          {dp.isCompleted ? (
                            <CheckCircle2 className="w-4 h-4 text-indigo-600 flex-shrink-0" />
                          ) : (
                            <Circle className="w-4 h-4 text-slate-300 flex-shrink-0 animate-pulse" />
                          )}
                          {dp.name}
                        </h4>

                        <p className="text-slate-500 text-xs mt-2 leading-relaxed">
                          {dp.description}
                        </p>
                      </div>

                      {/* Align trigger buttons */}
                      <div className="mt-4 pt-3 border-t border-slate-100 flex justify-between items-center bg-slate-50/40 -mx-5 -mb-5 px-5 py-3 rounded-b-xl">
                        <div className="text-[10.5px] font-mono text-slate-400">
                          🎯 耦合 DORA 测度指标：
                          <span className="text-slate-700 font-sans font-medium block mt-0.5">
                            {dp.metricTarget}
                          </span>
                        </div>

                        <div>
                          {dp.isCompleted ? (
                            <span className="text-[11px] font-mono font-extrabold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded border border-indigo-200">
                              ✓ 经验已织入本体模型
                            </span>
                          ) : (
                            <motion.button
                              whileHover={{ scale: 1.04 }}
                              whileTap={{ scale: 0.96 }}
                              onClick={() => onSelectDecisionPoint(dp)}
                              className="flex items-center gap-1.5 text-[11px] font-semibold text-white bg-indigo-600 hover:bg-indigo-700 px-3.5 py-1.5 rounded-lg cursor-pointer shadow-sm"
                            >
                              <Play className="w-3 h-3 fill-white" />
                              协同 DORA 访谈萃取
                            </motion.button>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

          </div>

        </div>
      </div>

      {/* Underline Generation trigger at the bottom */}
      <div className="mt-14 pt-6 border-t border-slate-200 w-full flex justify-center">
        <div className="relative">
          {/* Pulsing ring indicator */}
          {isAllCompleted && (
            <div className="absolute -inset-1 rounded-xl bg-gradient-to-r from-indigo-500 via-indigo-600 to-indigo-700 opacity-50 blur bg-size-200 animate-pulse" />
          )}

          <motion.button
            whileHover={isAllCompleted ? { scale: 1.03 } : {}}
            whileTap={isAllCompleted ? { scale: 0.97 } : {}}
            disabled={!isAllCompleted}
            onClick={onGenerateOntology}
            className={`relative px-12 py-4 rounded-xl font-sans font-bold text-sm tracking-widest uppercase transition-all duration-300 cursor-pointer shadow-md ${
              isAllCompleted
                ? 'bg-indigo-600 text-white border border-indigo-500 hover:bg-indigo-700 scale-105'
                : 'bg-slate-100 border border-slate-200 text-slate-400 cursor-not-allowed opacity-60 shadow-none'
            }`}
          >
            {isAllCompleted ? (
              <span className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-amber-300 animate-bounce" />
                所有决策点已就绪 ➔ 启动大合唱本体固化
              </span>
            ) : (
              <span>生成本体知识模型 (锁闭中 · 需要点亮全部决策因子)</span>
            )}
          </motion.button>
        </div>
      </div>

    </div>
  );
}
