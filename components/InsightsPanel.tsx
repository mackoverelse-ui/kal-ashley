
import React from 'react';
import { AIInsight } from '../types.ts';

interface InsightsPanelProps {
  insight: AIInsight | null;
  loading: boolean;
  onGenerate: () => void;
  hasFeedback: boolean;
}

export const InsightsPanel: React.FC<InsightsPanelProps> = ({ insight, loading, onGenerate, hasFeedback }) => {
  const sentimentStyles = {
    positive: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    neutral: 'bg-amber-50 text-amber-700 border-amber-200',
    negative: 'bg-rose-50 text-rose-700 border-rose-200'
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden h-full">
      <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
        <div>
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            AI Video Insights
          </h3>
          <p className="text-xs text-slate-500">Powered by Gemini AI</p>
        </div>
        <button 
          onClick={onGenerate}
          disabled={loading || !hasFeedback}
          className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
            loading || !hasFeedback 
              ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
              : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md active:scale-95'
          }`}
        >
          {loading ? 'Analyzing...' : 'Analyze Feedback'}
        </button>
      </div>

      <div className="p-8">
        {!insight ? (
          <div className="text-center py-12 text-slate-400 italic">
            {!hasFeedback ? "No feedback to analyze." : "Click Analyze to see insights."}
          </div>
        ) : (
          <div className="space-y-6">
            <div className={`px-3 py-1 rounded-full text-xs font-bold border inline-block ${sentimentStyles[insight.sentiment]}`}>
              {insight.sentiment.toUpperCase()} SENTIMENT
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900 uppercase mb-2">Summary</h4>
              <p className="text-slate-600 text-sm leading-relaxed">{insight.summary}</p>
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900 uppercase mb-2">Key Points</h4>
              <ul className="list-disc list-inside text-sm text-slate-600 space-y-1">
                {insight.keyPoints.map((p, i) => <li key={i}>{p}</li>)}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900 uppercase mb-2">Action Items</h4>
              <ul className="list-disc list-inside text-sm text-slate-600 space-y-1">
                {insight.actionableInsights.map((a, i) => <li key={i}>{a}</li>)}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
