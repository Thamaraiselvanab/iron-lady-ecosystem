import { useState, useEffect } from 'react';
import { X, Sparkles } from 'lucide-react';
import { Learner } from '../lib/supabase';
import { auditBHAG, AuditResult } from '../lib/aiAuditor';

interface LearnerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (learner: Omit<Learner, 'id' | 'created_at' | 'updated_at'>) => Promise<boolean>;
  learner?: Learner | null;
}

export function LearnerModal({ isOpen, onClose, onSave, learner }: LearnerModalProps) {
  const [name, setName] = useState('');
  const [program, setProgram] = useState<'Leadership Essentials' | '100 Board Members' | 'MBW'>('100 Board Members');
  const [bhag, setBhag] = useState('');
  const [status, setStatus] = useState<'Active' | 'Breakthrough' | 'Stuck'>('Active');
  const [auditResult, setAuditResult] = useState<AuditResult | null>(null);
  const [isAuditing, setIsAuditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (learner) {
      setName(learner.name);
      setProgram(learner.program);
      setBhag(learner.bhag);
      setStatus(learner.status);
      if (learner.audit_score > 0) {
        const result = auditBHAG(learner.bhag);
        setAuditResult(result);
      }
    } else {
      setName('');
      setProgram('100 Board Members');
      setBhag('');
      setStatus('Active');
      setAuditResult(null);
    }
    setError(null);
    setIsSaving(false);
  }, [learner, isOpen]);

  const handleAudit = () => {
    if (!bhag.trim()) return;

    setIsAuditing(true);
    setTimeout(() => {
      const result = auditBHAG(bhag);
      setAuditResult(result);
      setIsAuditing(false);
    }, 800);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSaving(true);

    try {
      const success = await onSave({
        name,
        program,
        bhag,
        audit_score: auditResult?.score || 0,
        status,
        recommended_war_tactic: auditResult?.warTactic || null,
      });

      if (success) {
        onClose();
      } else {
        setError('Failed to save learner. Please try again.');
      }
    } catch (err) {
      setError('An error occurred while saving. Please try again.');
      console.error(err);
    } finally {
      setIsSaving(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-gradient-to-r from-[#4A148C] to-[#6A1B9A] text-white p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold">
            {learner ? 'Edit Learner' : 'Add New Learner'}
          </h2>
          <button onClick={onClose} className="hover:bg-white/20 p-2 rounded-lg transition-all">
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-[#4A148C] focus:ring-2 focus:ring-[#4A148C]/20 outline-none transition-all"
              placeholder="Enter learner's name"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Program
            </label>
            <select
              value={program}
              onChange={(e) => setProgram(e.target.value as any)}
              required
              className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-[#4A148C] focus:ring-2 focus:ring-[#4A148C]/20 outline-none transition-all"
            >
              <option value="Leadership Essentials">Leadership Essentials</option>
              <option value="100 Board Members">100 Board Members</option>
              <option value="MBW">Master of Business Warfare</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              B-HAG (Big Hairy Audacious Goal)
            </label>
            <textarea
              value={bhag}
              onChange={(e) => setBhag(e.target.value)}
              required
              rows={4}
              className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-[#4A148C] focus:ring-2 focus:ring-[#4A148C]/20 outline-none transition-all resize-none"
              placeholder="Describe the learner's Big Hairy Audacious Goal..."
            />

            <button
              type="button"
              onClick={handleAudit}
              disabled={isAuditing || !bhag.trim()}
              className="mt-3 flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#D4AF37] to-[#FFD700] text-[#4A148C] font-semibold rounded-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Sparkles className={`w-5 h-5 ${isAuditing ? 'animate-spin' : ''}`} />
              {isAuditing ? 'Auditing...' : 'Audit Goal with AI'}
            </button>
          </div>

          {auditResult && (
            <>
              <div
                className="border-2 rounded-lg p-4"
                style={{ borderColor: auditResult.color }}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-semibold text-slate-700">AI Audit Result</span>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold" style={{ color: auditResult.color }}>
                      {auditResult.score}
                    </span>
                    <span className="text-slate-500">/10</span>
                  </div>
                </div>
                <p className="text-sm" style={{ color: auditResult.color }}>
                  {auditResult.feedback}
                </p>
              </div>

              <div className="border-3 border-[#D4AF37] bg-gradient-to-br from-[#D4AF37]/10 to-[#FFD700]/5 rounded-lg p-5">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-8 h-8 bg-[#D4AF37] rounded-full flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-5 h-5 text-[#4A148C]" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-[#4A148C]">RECOMMENDED WAR TACTIC</p>
                    <p className="text-lg font-black text-[#D4AF37] mt-1">{auditResult.warTactic}</p>
                  </div>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {auditResult.tacticDescription}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(auditResult.tacticDescription);
                  }}
                  className="mt-3 text-xs font-semibold text-[#D4AF37] hover:text-[#FFD700] transition-colors underline"
                >
                  Click to copy for student
                </button>
              </div>
            </>
          )}

          {error && (
            <div className="border-2 border-red-300 bg-red-50 rounded-lg p-4">
              <p className="text-sm text-red-700 font-medium">{error}</p>
            </div>
          )}

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as any)}
              required
              className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-[#4A148C] focus:ring-2 focus:ring-[#4A148C]/20 outline-none transition-all"
            >
              <option value="Active">Active</option>
              <option value="Breakthrough">Breakthrough</option>
              <option value="Stuck">Stuck</option>
            </select>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              disabled={isSaving}
              className="flex-1 px-6 py-3 border-2 border-slate-200 text-slate-700 font-semibold rounded-lg hover:bg-slate-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-[#4A148C] to-[#6A1B9A] text-white font-semibold rounded-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isSaving ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                  Saving...
                </>
              ) : (
                `${learner ? 'Update' : 'Add'} Learner`
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
