import { Crown, ExternalLink, Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative py-12 px-4 border-t border-iron-gold/20">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-iron-gold to-yellow-400 rounded-lg flex items-center justify-center">
              <Crown className="w-6 h-6 text-iron-purple" />
            </div>
            <div>
              <div className="text-white font-bold text-lg">Iron Lady</div>
              <div className="text-gray-400 text-sm">AI Career Counselor</div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-6">
            <a
              href="https://iamironlady.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-iron-gold hover:text-yellow-400 transition-colors duration-300 font-semibold"
            >
              Visit iamironlady.com
              <ExternalLink className="w-4 h-4" />
            </a>

            <div className="flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur-sm rounded-full border border-iron-gold/30">
              <Sparkles className="w-4 h-4 text-iron-gold" />
              <span className="text-gray-300 text-sm font-medium">
                Powered by AI
              </span>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-iron-gold/10 text-center">
          <p className="text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} Iron Lady AI Career Counselor. All rights reserved.
          </p>
          <p className="text-gray-500 text-xs mt-2">
            Empowering leaders to achieve strategic excellence through AI-powered guidance
          </p>
        </div>
      </div>
    </footer>
  );
}
