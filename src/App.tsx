/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { PageType, Ontology, DecisionPoint } from './types';
import { INITIAL_ONTOLOGIES, INITIAL_DECISION_POINTS } from './data';
import DIKWHero from './components/DIKWHero';
import OntologyDashboard from './components/OntologyDashboard';
import DecisionPointsBoard from './components/DecisionPointsBoard';
import DoraInterview from './components/DoraInterview';
import GrandFinale from './components/GrandFinale';
import { Network, RotateCcw } from 'lucide-react';

export default function App() {
  const [page, setPage] = useState<PageType>(() => {
    const saved = localStorage.getItem('gts_dora_page');
    return (saved as PageType) || 'DIKW';
  });

  const [ontologies, setOntologies] = useState<Ontology[]>(() => {
    const saved = localStorage.getItem('gts_dora_ontologies');
    return saved ? JSON.parse(saved) : INITIAL_ONTOLOGIES;
  });

  const [decisionPoints, setDecisionPoints] = useState<DecisionPoint[]>(() => {
    const saved = localStorage.getItem('gts_dora_dps');
    return saved ? JSON.parse(saved) : INITIAL_DECISION_POINTS;
  });

  const [selectedOntologyId, setSelectedOntologyId] = useState<string | null>(() => {
    return localStorage.getItem('gts_dora_selected_ontology');
  });

  const [selectedDecisionPoint, setSelectedDecisionPoint] = useState<DecisionPoint | null>(() => {
    const saved = localStorage.getItem('gts_dora_selected_dp');
    return saved ? JSON.parse(saved) : null;
  });

  // Automatically synchronize state elements directly into localStorage
  useEffect(() => {
    localStorage.setItem('gts_dora_page', page);
  }, [page]);

  useEffect(() => {
    localStorage.setItem('gts_dora_ontologies', JSON.stringify(ontologies));
  }, [ontologies]);

  useEffect(() => {
    localStorage.setItem('gts_dora_dps', JSON.stringify(decisionPoints));
  }, [decisionPoints]);

  useEffect(() => {
    if (selectedOntologyId) {
      localStorage.setItem('gts_dora_selected_ontology', selectedOntologyId);
    } else {
      localStorage.removeItem('gts_dora_selected_ontology');
    }
  }, [selectedOntologyId]);

  useEffect(() => {
    if (selectedDecisionPoint) {
      localStorage.setItem('gts_dora_selected_dp', JSON.stringify(selectedDecisionPoint));
    } else {
      localStorage.removeItem('gts_dora_selected_dp');
    }
  }, [selectedDecisionPoint]);

  // Select domain ontology
  const handleSelectOntology = (id: string) => {
    setSelectedOntologyId(id);
    setPage('DECISIONS');
  };

  // Add customized decision points
  const handleAddDecisionPoint = (
    name: string,
    desc: string,
    priority: 'HIGH' | 'MEDIUM' | 'LOW',
    metric: string
  ) => {
    if (!selectedOntologyId) return;
    const newDp: DecisionPoint = {
      id: `dp-custom-${Date.now()}`,
      ontologyId: selectedOntologyId,
      name,
      description: desc,
      category: '自定义架构场景',
      isCompleted: false,
      priority,
      metricTarget: metric
    };

    setDecisionPoints(prev => {
      const next = [...prev, newDp];
      setOntologies(old => old.map(o => {
        if (o.id === selectedOntologyId) {
          return { ...o, decisionPointsCount: o.decisionPointsCount + 1 };
        }
        return o;
      }));
      return next;
    });
  };

  // Delete decision points
  const handleDeleteDecisionPoint = (id: string) => {
    setDecisionPoints(prev => {
      const next = prev.filter(dp => dp.id !== id);
      setOntologies(old => old.map(o => {
        if (o.id === selectedOntologyId) {
          return { ...o, decisionPointsCount: Math.max(0, o.decisionPointsCount - 1) };
        }
        return o;
      }));
      return next;
    });
  };

  // Drilldown to interview console
  const handleSelectDecisionPoint = (dp: DecisionPoint) => {
    setSelectedDecisionPoint(dp);
    setPage('INTERVIEW');
  };

  // On successful interview publish
  const handlePublishInterview = (dpId: string) => {
    setDecisionPoints(prev => prev.map(dp => {
      if (dp.id === dpId) {
        return { ...dp, isCompleted: true };
      }
      return dp;
    }));
    setPage('DECISIONS');
  };

  // Return from end-state flow to master registry dashboard
  const handleResetFlow = () => {
    setPage('DASHBOARD');
  };

  // Complete clean state reset
  const handleHardReset = () => {
    localStorage.removeItem('gts_dora_page');
    localStorage.removeItem('gts_dora_ontologies');
    localStorage.removeItem('gts_dora_dps');
    localStorage.removeItem('gts_dora_selected_ontology');
    localStorage.removeItem('gts_dora_selected_dp');

    setPage('DIKW');
    setOntologies(INITIAL_ONTOLOGIES);
    setDecisionPoints(INITIAL_DECISION_POINTS);
    setSelectedOntologyId(null);
    setSelectedDecisionPoint(null);
  };

  const selectedOntology = ontologies.find(o => o.id === selectedOntologyId);

  return (
    <div className="min-h-screen bg-[var(--c-bg)] font-sans antialiased text-slate-800 selection:bg-indigo-600 selection:text-white">
      
      {/* Pristine White AIDA Header */}
      <header className="border-b border-slate-200/80 bg-white sticky top-0 z-40 px-6 py-4 shadow-xs">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          
          {/* Logo Brand Title */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setPage('DIKW')}>
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-indigo-700 flex items-center justify-center relative overflow-hidden shadow-sm">
              <Network className="w-5 h-5 text-white animate-pulse" />
              <div className="absolute inset-x-0 bottom-0 h-[3px] bg-cyan-400" />
            </div>
            <div>
              <span className="text-[9px] font-mono tracking-[0.25em] text-indigo-600 font-bold leading-none block uppercase">
                GTS DORA INSIGHT SYSTEMS
              </span>
              <h1 className="text-sm font-extrabold text-slate-900 tracking-tight font-sans mt-0.5">
                DORA 知识工程与访谈系统
              </h1>
            </div>
          </div>

          {/* Location indicators and State reset widget */}
          <div className="flex items-center gap-4 flex-wrap text-xs">
            
            {/* Active Position Badge */}
            <div className="hidden md:flex items-center gap-2 bg-slate-50 border border-slate-200 px-3.5 py-1.5 rounded-full font-mono text-slate-500 shadow-sm">
              <span className="font-semibold text-slate-400 select-none">定位:</span>
              <span className="text-indigo-600 font-bold">
                {page === 'DIKW' && 'DIKW 智慧大图景'}
                {page === 'DASHBOARD' && '领域本体大盘'}
                {page === 'DECISIONS' && `决策点: ${selectedOntology?.name || '研发效能'}`}
                {page === 'INTERVIEW' && `DORA访谈: ${selectedDecisionPoint?.name || '萃取进行中'}`}
                {page === 'GENERATOR' && '终局固化: 领域本体图谱'}
              </span>
            </div>

            {/* Hard Reset System State */}
            <button
              onClick={handleHardReset}
              className="flex items-center gap-1.5 py-1.5 px-3 rounded-lg bg-white border border-slate-200 hover:border-slate-300 text-slate-500 hover:text-slate-800 text-xs font-semibold cursor-pointer transition-colors shadow-xs"
              title="一键恢复初始化体验"
            >
              <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
              重置系统
            </button>
          </div>

        </div>
      </header>

      {/* Main Core Viewport Container */}
      <main className="max-w-7xl mx-auto px-4 md:px-6 py-6 transition-all duration-300">
        
        {page === 'DIKW' && (
          <DIKWHero onTransitionComplete={() => setPage('DASHBOARD')} />
        )}

        {page === 'DASHBOARD' && (
          <OntologyDashboard
            ontologies={ontologies}
            onSelectOntology={handleSelectOntology}
          />
        )}

        {page === 'DECISIONS' && selectedOntology && (
          <DecisionPointsBoard
            ontology={selectedOntology}
            decisionPoints={decisionPoints}
            onBack={() => setPage('DASHBOARD')}
            onAdd={handleAddDecisionPoint}
            onDelete={handleDeleteDecisionPoint}
            onSelectDecisionPoint={handleSelectDecisionPoint}
            onGenerateOntology={() => setPage('GENERATOR')}
          />
        )}

        {page === 'INTERVIEW' && selectedDecisionPoint && (
          <DoraInterview
            decisionPoint={selectedDecisionPoint}
            onBack={() => setPage('DECISIONS')}
            onPublish={handlePublishInterview}
          />
        )}

        {page === 'GENERATOR' && (
          <GrandFinale onReturnToDashboard={handleResetFlow} />
        )}

      </main>

      {/* Clean Slate Footer */}
      <footer className="border-t border-slate-200 bg-white py-6 px-6 text-center text-xs text-slate-400 mt-12 max-w-7xl mx-auto rounded-t-2xl shadow-xs">
        <p className="font-mono font-bold tracking-widest text-[10px] uppercase">
          DORA ONTOLOGY BUILDER ENGINE © 2026 · STANDARDIZED KNOWLEDGE AND PROCESS EXTRACTION
        </p>
      </footer>

    </div>
  );
}
