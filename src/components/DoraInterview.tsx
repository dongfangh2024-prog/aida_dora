import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { DecisionPoint, ChatMessage, StorySlice } from '../types';
import { REF_STORY_SLICES, PRESET_CHATS } from '../data';
import { 
  FileText, Send, CheckSquare, Zap, Network, ArrowLeft, Bot, HelpCircle, User, ShieldCheck, Database, Volume2, Sparkles
} from 'lucide-react';

interface DoraInterviewProps {
  decisionPoint: DecisionPoint;
  onBack: () => void;
  onPublish: (dpId: string) => void;
}

export default function DoraInterview({ decisionPoint, onBack, onPublish }: DoraInterviewProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(PRESET_CHATS);
  const [inputValue, setInputValue] = useState('');
  const [selectedStory, setSelectedStory] = useState<string>('story-1');
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [isSimulating, setIsSimulating] = useState(false);
  
  // Realtime topology visualization nodes state
  const [schemaNodes, setSchemaNodes] = useState([
    { id: '1', label: 'DoraMTTR', type: 'metric', lit: true, desc: '服务恢复时间目标 10m' },
    { id: '2', label: '从库暂态延迟监测', type: 'factor', lit: true, desc: '监测延迟 > 60秒' },
    { id: '3', label: '云数据库从库', type: 'entity', lit: false, desc: '暂态死锁阻塞源' },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll logic
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Handle manual user text submit
  const handleSendMessage = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputValue.trim()) return;

    const newMsg: ChatMessage = {
      id: `custom-${Date.now()}`,
      role: 'interviewee',
      content: inputValue,
      timestamp: new Date().toLocaleTimeString('zh-CN', { hour12: false })
    };

    setMessages(prev => [...prev, newMsg]);
    setInputValue('');

    // Trigger next dialogue cycle with animated node lighting
    setTimeout(() => {
      setSchemaNodes(prev => {
        const next = [...prev];
        const unlit = next.find(n => !n.lit);
        if (unlit) {
          unlit.lit = true;
        } else {
          next.push({
            id: `node-${Date.now()}`,
            label: '本地Redis暂存区',
            type: 'action',
            lit: true,
            desc: '降级挂载本地持久化缓存'
          });
        }
        return next;
      });

      const botResponse: ChatMessage = {
        id: `bot-${Date.now()}`,
        role: 'interviewer',
        content: `『系统规则解释器』已检测到您的非凡陈述：已自动抽取 [本地Redis缓存区] 并织入关联拓扑 (云数据库隔离 ➔ 连接持久化暂存)。该实体将永久写入 GTS 智算体系，并直接接通您的 DORA-服务恢复时间 机制。`,
        timestamp: new Date().toLocaleTimeString('zh-CN', { hour12: false })
      };
      setMessages(prev => [...prev, botResponse]);
    }, 900);
  };

  // AI-powered simulated expert interview sequence (non-linear playout)
  const startAiSimulation = () => {
    if (isSimulating) return;
    setIsSimulating(true);

    const simulationSteps = [
      {
        msg: '【智能萃取代理】拉取并提纯 Wiki 切片《P0级高负载自愈手册》核心决策：主备时延偏高时，启动网关权重硬剔除。',
        role: 'system' as const,
        delay: 500,
        nodeToLit: '3' // Lit up database nodes
      },
      {
        msg: '大厂的典型隐性规则和应对之道是：网关直接降低对高延迟从库的路由权重至 0%，同时通知分布式缓存发送配置生存期指令，使用本地脏缓存作为防雪崩兜底，从而完全隔离突发阻塞并自愈。',
        role: 'interviewee' as const,
        delay: 2000,
        newNode: {
          id: '4',
          label: '流控降级规则',
          type: 'action',
          lit: true,
          desc: 'API网关降级从库比率，减少积压'
        }
      },
      {
        msg: '完全采信！系统通过机器学习公式在背后直接构筑并解锁关系：`DecisionFactor = DelayDB(Slave) > 60s -> Isolate(SlaveNode) && RouteTo(Cache_Buffer)`. 此因果因，已经成功并入您的效能控制模型，直接降低 DORA 排查开销达 75%！',
        role: 'interviewer' as const,
        delay: 3800,
        newNode: {
          id: '5',
          label: '自适应隔离拓扑',
          type: 'action',
          lit: true,
          desc: '成功并入 GTS 全息管控内核'
        }
      }
    ];

    simulationSteps.forEach((step, idx) => {
      setTimeout(() => {
        const newMsg: ChatMessage = {
          id: `sim-${idx}-${Date.now()}`,
          role: step.role,
          content: step.msg,
          timestamp: new Date().toLocaleTimeString('zh-CN', { hour12: false })
        };
        setMessages(prev => [...prev, newMsg]);

        if (step.nodeToLit) {
          setSchemaNodes(prev => prev.map(n => n.id === step.nodeToLit ? { ...n, lit: true } : n));
        }
        if (step.newNode) {
          setSchemaNodes(prev => [...prev, step.newNode!]);
        }

        if (idx === simulationSteps.length - 1) {
          setIsSimulating(false);
        }
      }, step.delay);
    });
  };

  // Publish dialogue findings
  const handlePublish = () => {
    setShowSuccessModal(true);
  };

  return (
    <div id="dora-interview-root" className="w-full py-4 min-h-[82vh] max-w-7xl mx-auto">
      
      {/* Top Header Controls Panel */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-white border border-slate-200/80 p-4 rounded-xl mb-6 shadow-sm gap-4">
        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onBack}
            className="p-2 rounded-lg bg-white border border-slate-200 text-slate-500 hover:text-slate-800 cursor-pointer shadow-xs"
          >
            <ArrowLeft className="w-4 h-4" />
          </motion.button>
          <div>
            <div className="text-[9px] text-indigo-600 font-mono font-bold tracking-widest uppercase">Expert Knowledge Refinery</div>
            <h3 className="text-base font-extrabold text-slate-900 tracking-tight">
              DORA 隐性经验萃取：{decisionPoint.name}
            </h3>
          </div>
        </div>

        {/* AI Action button with custom lighting pulse */}
        <button
          onClick={startAiSimulation}
          disabled={isSimulating}
          className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg border text-xs font-mono font-semibold transition-all duration-300 ${
            isSimulating 
              ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
              : 'bg-indigo-50 border-indigo-200 text-indigo-700 hover:bg-indigo-100/70 hover:border-indigo-300 cursor-pointer animate-pulse'
          }`}
        >
          <Bot className="w-4 h-4" />
          {isSimulating ? 'AI 萃取建模中...' : 'AI 自动化专家访谈'}
        </button>
      </div>

      {/* Main Multi-Column Split Framework */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Column: Reference Wiki fragments list (AIDA Table style) */}
        <div className="lg:col-span-3 flex flex-col gap-4">
          <div className="bg-white border border-slate-200/80 rounded-xl p-5 flex flex-col justify-between shadow-sm">
            <div>
              <span className="text-[10px] font-mono text-slate-400 font-bold block uppercase tracking-wider mb-2">背景经验参考切片 (Wiki)</span>
              <h4 className="text-xs font-mono font-bold text-slate-800 mb-4 flex items-center gap-1.5 border-b border-slate-100 pb-2">
                <FileText className="w-4 h-4 text-indigo-600" />
                多源背景经验切片
              </h4>

              <div className="space-y-3">
                {REF_STORY_SLICES.map((story) => (
                  <button
                    key={story.id}
                    onClick={() => setSelectedStory(story.id)}
                    className={`w-full text-left p-3 rounded-lg border transition-all duration-200 cursor-pointer ${
                      selectedStory === story.id
                        ? 'bg-indigo-50/50 border-indigo-400 shadow-xs'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex justify-between items-center gap-2">
                      <span className="text-xs font-bold text-slate-800 truncate block max-w-[140px]">
                        {story.title}
                      </span>
                      <span className="text-[8px] font-mono font-bold bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded border border-slate-200">
                        {story.tag}
                      </span>
                    </div>
                    <span className="text-[10px] text-slate-400 block font-mono mt-1">
                      {story.source}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Selection display block */}
            <div className="mt-6 p-4 rounded-lg bg-slate-50 border border-slate-200 shadow-inner">
              <span className="text-[9.5px] font-mono font-bold text-indigo-600 block uppercase">[ 当前切片文本还原 ]</span>
              <p className="text-[11.5px] text-slate-600 mt-2 leading-relaxed">
                {REF_STORY_SLICES.find(s => s.id === selectedStory)?.content}
              </p>
            </div>
          </div>
        </div>

        {/* Middle Column: Interactive transcript flow thread */}
        <div className="lg:col-span-5 flex flex-col justify-between bg-white border border-slate-200/80 rounded-xl p-5 min-h-[480px] shadow-sm">
          
          {/* Chat Container list */}
          <div className="flex-1 overflow-y-auto max-h-[385px] space-y-4 pr-1 scrollbar-thin">
            {messages.map((msg) => {
              const isInterviewer = msg.role === 'interviewer';
              const isSystem = msg.role === 'system';

              if (isSystem) {
                return (
                  <div key={msg.id} className="flex justify-center my-2">
                    <span className="text-[10.5px] font-mono bg-indigo-50 text-indigo-700 font-bold px-3 py-1.5 rounded-full border border-indigo-100 shadow-xs max-w-sm text-center flex items-center gap-1.5">
                      <Zap className="w-3.5 h-3.5 text-indigo-500 animate-pulse" />
                      {msg.content}
                    </span>
                  </div>
                );
              }

              return (
                <div
                  key={msg.id}
                  className={`flex gap-3 ${isInterviewer ? 'justify-start' : 'justify-end'}`}
                >
                  {isInterviewer && (
                    <div className="w-7 h-7 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 flex-shrink-0 shadow-xs">
                      <Bot className="w-4 h-4" />
                    </div>
                  )}

                  <div className={`max-w-[85%] rounded-xl p-3 text-xs md:text-sm ${
                    isInterviewer 
                      ? 'bg-slate-50 border border-slate-150 text-slate-800 rounded-tl-none'
                      : 'bg-indigo-50/70 border border-indigo-100 text-indigo-900 rounded-tr-none font-medium'
                  }`}>
                    {/* Receiver/Sender label */}
                    <div className="flex justify-between items-center gap-4 text-[9px] text-slate-400 font-mono mb-1.5 border-b border-black/5 pb-1">
                      <span className="font-bold">{isInterviewer ? '🤖 GPT-Ontology-Agent' : '👤 研发主审/领域骨干'}</span>
                      <span className="tabular-nums">{msg.timestamp}</span>
                    </div>
                    {msg.content}
                  </div>

                  {!isInterviewer && (
                    <div className="w-7 h-7 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-600 flex-shrink-0 shadow-xs">
                      <User className="w-4 h-4" />
                    </div>
                  )}
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>

          {/* Form input controllers panel */}
          <form onSubmit={handleSendMessage} className="mt-4 pt-4 border-t border-slate-100 flex gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="请陈述高可用主观熔断的触发场景、限制、阀值（或直接启动AI大模型提取）..."
              className="flex-1 bg-slate-50 border border-slate-200 hover:border-slate-300 focus:bg-white focus:border-indigo-500 focus:outline-none rounded-lg px-3 py-2 text-xs md:text-sm text-slate-800 transition-all font-sans"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="p-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer shadow-sm"
            >
              <Send className="w-4 h-4" />
            </motion.button>
          </form>

        </div>

        {/* Right Column: Real-time Schema Parsing Preview */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="bg-white border border-slate-200/80 rounded-xl p-5 flex flex-col justify-between shadow-sm h-full">
            <div>
              <span className="text-[10px] font-mono text-slate-400 font-bold block uppercase tracking-wider">ONTOLOGY SCHEMA PARSER</span>
              <h4 className="text-xs font-mono font-bold text-slate-800 mt-2 mb-4 flex items-center gap-1.5 border-b border-slate-100 pb-2">
                <Network className="w-4 h-4 text-emerald-600" />
                局部三元组图谱实时提取
              </h4>

              {/* Topology SVG graph on light canvas */}
              <div className="relative h-60 w-full rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-grid-glow opacity-60" />
                
                <svg className="absolute inset-0 w-full h-full pointer-events-none">
                  <defs>
                    <linearGradient id="laser-indigo" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#3551d8" stopOpacity="0.9" />
                      <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.9" />
                    </linearGradient>
                  </defs>

                  {/* Draw edges */}
                  {schemaNodes.map((node, i) => {
                    const next = schemaNodes[i + 1];
                    if (!next) return null;
                    
                    const x1 = 100 + Math.cos(i * 1.5) * 60;
                    const y1 = 120 + Math.sin(i * 1.5) * 45;
                    const x2 = 100 + Math.cos((i + 1) * 1.5) * 60;
                    const y2 = 120 + Math.sin((i + 1) * 1.5) * 45;

                    const isLineLit = node.lit && next.lit;

                    return (
                      <g key={`line-svg-${node.id}-${next.id}`}>
                        <line
                          x1={x1}
                          y1={y1}
                          x2={x2}
                          y2={y2}
                          stroke={isLineLit ? "url(#laser-indigo)" : "#cbd5e1"}
                          strokeWidth={isLineLit ? "2.5" : "1.5"}
                          strokeDasharray={isLineLit ? undefined : "3,3"}
                        />
                        {isLineLit && (
                          <circle cx={(x1+x2)/2} cy={(y1+y2)/2} r="2.5" fill="#3551d8">
                            <animate attributeName="r" values="2.5;4.5;2.5" dur="1.8s" repeatCount="indefinite" />
                          </circle>
                        )}
                      </g>
                    );
                  })}
                </svg>

                {/* Draw nodes */}
                {schemaNodes.map((node, i) => {
                  const x = 100 + Math.cos(i * 1.5) * 60;
                  const y = 120 + Math.sin(i * 1.5) * 45;

                  return (
                    <motion.div
                      key={node.id}
                      initial={{ scale: 0.8 }}
                      animate={{ scale: 1 }}
                      className="absolute flex flex-col items-center justify-center p-2 rounded-lg border bg-white shadow-sm"
                      style={{ 
                        left: `${x - 20}%`, 
                        top: `${y - 15}%`, 
                        borderColor: node.lit ? '#3551d8' : '#e2e8f0',
                        boxShadow: node.lit ? '0 4px 10px rgba(53,81,216,0.12)' : undefined
                      }}
                    >
                      <span className={`text-[10px] font-bold text-center truncate max-w-[90px] ${
                        node.lit ? 'text-indigo-800' : 'text-slate-400'
                      }`}>
                        {node?.label}
                      </span>
                      <span className="text-[7px] font-mono font-bold text-slate-400 uppercase">
                        {node?.type}
                      </span>
                    </motion.div>
                  );
                })}
              </div>

              {/* Raw triple statements extractor logger */}
              <div className="mt-4 space-y-1.5 max-h-[140px] overflow-y-auto">
                <span className="text-[10px] font-mono text-slate-400 font-bold block uppercase">[ 逻辑断定与三元组映射日志 ]</span>
                {schemaNodes.map((node) => (
                  <div key={node.id} className="flex justify-between items-center gap-2 p-2 rounded bg-slate-50 border border-slate-200">
                    <span className="text-[11px] font-mono font-bold text-indigo-700 truncate max-w-[120px]">{node.label}</span>
                    <span className="text-[10px] text-slate-500 font-medium text-right truncate max-w-[150px]">{node.desc}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Publish controls actions */}
            <div className="pt-4 border-t border-slate-100 w-full flex flex-col gap-2">
              <span className="text-[10px] text-slate-400 text-center font-mono">
                映射通过后将正式固结并在决策看板中变亮
              </span>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handlePublish}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-sans text-xs font-bold uppercase tracking-wider py-3.5 rounded-xl border border-indigo-400/20 cursor-pointer shadow-md"
              >
                发布访谈成果并沉淀经验
              </motion.button>
            </div>
          </div>
        </div>

      </div>

      {/* Ceremony Success Modal on blurred white background overlay */}
      <AnimatePresence>
        {showSuccessModal && (
          <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-md flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 30 }}
              transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
              className="bg-white max-w-md w-full rounded-2xl p-8 border border-indigo-200 text-center relative overflow-hidden shadow-2xl"
            >
              {/* Pulsing glow laser strip at the top */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-indigo-500 to-indigo-700 animate-pulse" />
              
              <div className="mx-auto w-16 h-16 rounded-full bg-emerald-50 border-2 border-emerald-400 flex items-center justify-center text-emerald-500 mb-5 relative shadow-sm">
                <ShieldCheck className="w-9 h-9 text-emerald-600" />
                <span className="absolute -inset-1.5 rounded-full border-2 border-emerald-400/20 animate-ping" />
              </div>

              <span className="text-[10px] font-mono text-indigo-600 font-bold tracking-widest uppercase block mb-1">
                Extraction Accomplished 经验萃取成功
              </span>
              <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight">
                经验萃取与三元组关联成功！
              </h2>
              
              <p className="text-slate-500 text-xs md:text-sm mt-3 leading-relaxed">
                组织中的隐性经验（<strong>{decisionPoint.name}</strong>）已顺利物化。该知识资产正在通过 GTS 全息系统正式织入 <strong>【研发效能拓扑本体】</strong> 模型，完美映射至 <strong>{decisionPoint.metricTarget}</strong> 核心控制面。
              </p>

              {/* Map list inside modal */}
              <div className="my-6 p-4 rounded-xl bg-slate-50 border border-slate-200 font-mono text-xs text-left text-slate-700 space-y-1.5">
                <div className="flex items-center gap-1.5 text-indigo-700 font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                  ▶ [COMPLETED] 注入：高可用自愈谓词
                </div>
                <div className="flex items-center gap-1.5 text-indigo-700 font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                  ▶ [COMPLETED] 连线：微服务 MTTR 控制分支
                </div>
                <div className="flex items-center gap-1.5 text-slate-500">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                  ▶ [ACTIVE] 本体关联：GTS_INTEGRITY_KUST
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  setShowSuccessModal(false);
                  onPublish(decisionPoint.id);
                }}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-sans font-bold text-xs uppercase py-3 rounded-lg cursor-pointer shadow-sm"
              >
                授权织入并返回控制看板
              </motion.button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
