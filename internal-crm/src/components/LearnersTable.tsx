import { useState } from 'react';
import { Pencil, Trash2, AlertTriangle, CheckCircle, Sparkles, ChevronDown, ChevronUp, Copy } from 'lucide-react';
import { Learner } from '../lib/supabase';

interface LearnersTableProps {
  learners: Learner[];
  onEdit: (learner: Learner) => void;
  onDelete: (id: string) => void;
}

export function LearnersTable({ learners, onEdit, onDelete }: LearnersTableProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const getStatusBadge = (status: string) => {
    const badges = {
      Active: 'bg-blue-100 text-blue-700 border-blue-200',
      Breakthrough: 'bg-green-100 text-green-700 border-green-200',
      Stuck: 'bg-red-100 text-red-700 border-red-200'
    };
    return badges[status as keyof typeof badges] || badges.Active;
  };

  const getScoreBadge = (score: number) => {
    if (score <= 4) return { bg: 'bg-red-500', text: 'SAFE' };
    if (score <= 7) return { bg: 'bg-amber-500', text: 'MODERATE' };
    return { bg: 'bg-[#D4AF37]', text: 'AUDACIOUS' };
  };

  const getStatusIcon = (status: string) => {
    if (status === 'Breakthrough') return <CheckCircle className="w-4 h-4" />;
    if (status === 'Stuck') return <AlertTriangle className="w-4 h-4" />;
    return <Sparkles className="w-4 h-4" />;
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gradient-to-r from-[#4A148C] to-[#6A1B9A] text-white">
              <th className="px-6 py-4 text-left text-sm font-bold">Name</th>
              <th className="px-6 py-4 text-left text-sm font-bold">Program</th>
              <th className="px-6 py-4 text-left text-sm font-bold">B-HAG</th>
              <th className="px-6 py-4 text-center text-sm font-bold">Score</th>
              <th className="px-6 py-4 text-center text-sm font-bold">Status</th>
              <th className="px-6 py-4 text-center text-sm font-bold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {learners.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-6 py-12 text-center text-slate-500">
                  <div className="flex flex-col items-center gap-3">
                    <Sparkles className="w-12 h-12 text-slate-300" />
                    <p className="text-lg font-medium">No learners yet</p>
                    <p className="text-sm">Add your first learner to start tracking their War Path</p>
                  </div>
                </td>
              </tr>
            ) : (
              learners.flatMap((learner) => {
                const scoreBadge = getScoreBadge(learner.audit_score);
                const isExpanded = expandedId === learner.id;
                return [
                  <tr key={learner.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 w-6">
                      <button
                        onClick={() => setExpandedId(isExpanded ? null : learner.id)}
                        className="text-[#4A148C] hover:bg-[#4A148C]/10 p-1 rounded transition-all"
                      >
                        {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                      </button>
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-semibold text-slate-900">{learner.name}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-slate-600">{learner.program}</span>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-slate-700 max-w-md line-clamp-2">
                        {learner.bhag}
                      </p>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex flex-col items-center gap-1">
                        <span className={`${scoreBadge.bg} text-white text-xs font-bold px-3 py-1 rounded-full`}>
                          {learner.audit_score}/10
                        </span>
                        <span className="text-xs text-slate-500 font-medium">{scoreBadge.text}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border ${getStatusBadge(learner.status)}`}>
                        {getStatusIcon(learner.status)}
                        {learner.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => onEdit(learner)}
                          className="p-2 hover:bg-[#4A148C]/10 rounded-lg transition-all text-[#4A148C] hover:text-[#6A1B9A]"
                          title="Edit learner"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`Are you sure you want to delete ${learner.name}?`)) {
                              onDelete(learner.id);
                            }
                          }}
                          className="p-2 hover:bg-red-50 rounded-lg transition-all text-red-600 hover:text-red-700"
                          title="Delete learner"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>,
                  isExpanded && learner.recommended_war_tactic ? (
                    <tr key={`${learner.id}-tactic`} className="bg-gradient-to-r from-[#D4AF37]/5 to-[#FFD700]/5">
                      <td colSpan={7} className="px-6 py-4">
                        <div className="border-2 border-[#D4AF37] bg-white rounded-lg p-5 ml-4">
                          <div className="flex items-start gap-3 mb-3">
                            <div className="w-8 h-8 bg-[#D4AF37] rounded-full flex items-center justify-center flex-shrink-0">
                              <Sparkles className="w-5 h-5 text-[#4A148C]" />
                            </div>
                            <div className="flex-1">
                              <p className="text-xs font-bold text-[#4A148C] tracking-wide">RECOMMENDED WAR TACTIC</p>
                              <p className="text-lg font-black text-[#D4AF37] mt-1">{learner.recommended_war_tactic}</p>
                            </div>
                          </div>
                          <p className="text-sm text-slate-700 leading-relaxed mb-3">
                            {learner.recommended_war_tactic === 'The Expansion Tactic'
                              ? '10X THE NUMBERS: Force exponential growth. Every metric must multiply by 10. If targeting 10% revenue growth, pivot to 100%. If aiming for a team lead role, pivot to regional executive. The goal must make them visibly uncomfortable when stated aloud.'
                              : learner.recommended_war_tactic === 'The Network Leverage Tactic'
                              ? 'IDENTIFY 3 BOARD-LEVEL MENTORS: This student needs elite guidance. Task: Find 3 people already at their target level or above and secure mentorship. This accelerates the 5-10 year plan to 12-24 months through insider knowledge and direct introductions.'
                              : 'GLOBAL EXECUTIVE ROADMAP: Build a 36-month blueprint for the C-suite. Milestones: (12mo) Industry mastery + 1 board seat, (24mo) Visible thought leadership + strategic alliances, (36mo) Executive role negotiation. Execute with a personal board of advisors.'}
                          </p>
                          <button
                            onClick={() => {
                              const tactic = `${learner.recommended_war_tactic}\n\n${
                                learner.recommended_war_tactic === 'The Expansion Tactic'
                                  ? '10X THE NUMBERS: Force exponential growth. Every metric must multiply by 10. If targeting 10% revenue growth, pivot to 100%. If aiming for a team lead role, pivot to regional executive. The goal must make them visibly uncomfortable when stated aloud.'
                                  : learner.recommended_war_tactic === 'The Network Leverage Tactic'
                                  ? 'IDENTIFY 3 BOARD-LEVEL MENTORS: This student needs elite guidance. Task: Find 3 people already at their target level or above and secure mentorship. This accelerates the 5-10 year plan to 12-24 months through insider knowledge and direct introductions.'
                                  : 'GLOBAL EXECUTIVE ROADMAP: Build a 36-month blueprint for the C-suite. Milestones: (12mo) Industry mastery + 1 board seat, (24mo) Visible thought leadership + strategic alliances, (36mo) Executive role negotiation. Execute with a personal board of advisors.'
                              }`;
                              navigator.clipboard.writeText(tactic);
                            }}
                            className="flex items-center gap-1.5 text-xs font-semibold text-[#D4AF37] hover:text-[#FFD700] transition-colors"
                          >
                            <Copy className="w-4 h-4" />
                            Copy for student
                          </button>
                        </div>
                      </td>
                    </tr>
                  ) : null,
                ];
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
