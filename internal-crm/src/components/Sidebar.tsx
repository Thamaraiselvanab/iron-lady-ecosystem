import { Users, Target, TrendingUp, Award } from 'lucide-react';

export function Sidebar() {
  return (
    <div className="w-64 bg-gradient-to-b from-[#4A148C] to-[#6A1B9A] text-white h-screen flex flex-col">
      <div className="p-6 border-b border-purple-400/30">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-[#D4AF37] to-[#FFD700] rounded-lg flex items-center justify-center">
            <Award className="w-6 h-6 text-[#4A148C]" />
          </div>
          <div>
            <h1 className="text-xl font-bold">Iron Lady</h1>
            <p className="text-xs text-purple-200">Breakthrough CRM</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4">
        <div className="space-y-2">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-white/10 hover:bg-white/20 transition-all">
            <Users className="w-5 h-5" />
            <span className="font-medium">War Path Dashboard</span>
          </button>

          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/10 transition-all text-purple-200">
            <Target className="w-5 h-5" />
            <span>B-HAG Auditor</span>
          </button>

          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/10 transition-all text-purple-200">
            <TrendingUp className="w-5 h-5" />
            <span>Performance Analytics</span>
          </button>
        </div>
      </nav>

      <div className="p-4 border-t border-purple-400/30">
        <div className="bg-white/10 rounded-lg p-4">
          <p className="text-xs text-purple-200 mb-2">Efficiency Gain</p>
          <p className="text-2xl font-bold text-[#D4AF37]">80%</p>
          <p className="text-xs text-purple-200 mt-1">Manual review time saved</p>
        </div>
      </div>
    </div>
  );
}
