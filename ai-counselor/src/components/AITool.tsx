import { Bot, Sparkles } from 'lucide-react';

export default function AITool() {
  return (
    <section id="ai-tool" className="relative py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-6 py-3 mb-6 bg-iron-gold/10 border border-iron-gold/30 rounded-full backdrop-blur-sm">
            <Bot className="w-5 h-5 text-iron-gold" />
            <span className="text-iron-gold font-semibold tracking-wide text-sm uppercase">
              AI Career Counselor
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Your Strategic Leadership Advisor
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Experience personalized career guidance powered by advanced AI technology
          </p>
        </div>

        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-iron-gold via-yellow-400 to-iron-gold rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>

          <div className="relative bg-white/5 backdrop-blur-lg rounded-2xl p-2 border-2 border-iron-gold/30 shadow-2xl">
            <div className="absolute top-4 left-4 flex items-center gap-2 z-10">
              <Sparkles className="w-5 h-5 text-iron-gold animate-pulse" />
              <span className="text-sm font-semibold text-white bg-iron-purple/80 px-3 py-1 rounded-full backdrop-blur-sm">
                Live AI Assistant
              </span>
            </div>

            <div className="bg-white rounded-xl overflow-hidden shadow-inner">
              <iframe
                src="https://www.chatbase.co/h2gdchK5-tyiK4awO_TKk/help"
                width="100%"
                height="700px"
                style={{ border: 'none' }}
                title="Iron Lady AI Career Counselor"
                className="w-full"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <div className="text-center p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-iron-gold/20">
            <div className="w-12 h-12 bg-iron-gold/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-6 h-6 text-iron-gold" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Instant Insights</h3>
            <p className="text-gray-300 text-sm">Get immediate strategic guidance tailored to your goals</p>
          </div>

          <div className="text-center p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-iron-gold/20">
            <div className="w-12 h-12 bg-iron-gold/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Bot className="w-6 h-6 text-iron-gold" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">AI-Powered</h3>
            <p className="text-gray-300 text-sm">Advanced algorithms analyze your unique situation</p>
          </div>

          <div className="text-center p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-iron-gold/20">
            <div className="w-12 h-12 bg-iron-gold/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-iron-gold font-bold text-xl">24/7</span>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Always Available</h3>
            <p className="text-gray-300 text-sm">Access your advisor anytime, anywhere you need</p>
          </div>
        </div>
      </div>
    </section>
  );
}
