import { Target, TrendingUp, Award } from 'lucide-react';
import { Learner } from '../lib/supabase';

interface StatsBarProps {
  learners: Learner[];
}

export function StatsBar({ learners }: StatsBarProps) {
  const activeBHAGs = learners.filter(l => l.status === 'Active' || l.status === 'Breakthrough').length;

  const avgScore = learners.length > 0
    ? (learners.reduce((sum, l) => sum + l.audit_score, 0) / learners.length).toFixed(1)
    : '0.0';

  const breakthroughs = learners.filter(l => l.status === 'Breakthrough').length;
  const successRate = learners.length > 0
    ? ((breakthroughs / learners.length) * 100).toFixed(0)
    : '0';

  return (
    <div className="grid grid-cols-3 gap-6 mb-8">
      <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-[#4A148C]">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-600">Total Active B-HAGs</p>
            <p className="text-3xl font-bold text-slate-900 mt-2">{activeBHAGs}</p>
          </div>
          <div className="w-12 h-12 bg-[#4A148C]/10 rounded-lg flex items-center justify-center">
            <Target className="w-6 h-6 text-[#4A148C]" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-[#D4AF37]">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-600">Avg. Ambition Score</p>
            <p className="text-3xl font-bold text-slate-900 mt-2">{avgScore} <span className="text-lg text-slate-500">/10</span></p>
          </div>
          <div className="w-12 h-12 bg-[#D4AF37]/10 rounded-lg flex items-center justify-center">
            <TrendingUp className="w-6 h-6 text-[#D4AF37]" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-500">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-600">Success Rate</p>
            <p className="text-3xl font-bold text-slate-900 mt-2">{successRate}%</p>
          </div>
          <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center">
            <Award className="w-6 h-6 text-green-500" />
          </div>
        </div>
      </div>
    </div>
  );
}
