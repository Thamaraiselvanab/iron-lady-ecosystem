import { Crown, ArrowDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-20">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-iron-purple/50 to-iron-purple" />

      <div className="relative z-10 max-w-6xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-6 py-3 mb-8 bg-iron-gold/10 border border-iron-gold/30 rounded-full backdrop-blur-sm">
          <Crown className="w-5 h-5 text-iron-gold" />
          <span className="text-iron-gold font-semibold tracking-wide text-sm uppercase">
            Iron Lady AI Career Counselor
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-6 tracking-tight leading-tight">
          Unleash Your
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-iron-gold via-yellow-300 to-iron-gold animate-pulse">
            Strategic Leadership
          </span>
        </h1>

        <p className="text-xl md:text-2xl text-gray-200 mb-12 max-w-3xl mx-auto font-light leading-relaxed">
          Move from balancing to maximizing with our{' '}
          <span className="text-iron-gold font-semibold">Business War Tactics</span>
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="#ai-tool"
            className="group px-8 py-4 bg-gradient-to-r from-iron-gold to-yellow-500 text-iron-purple font-bold rounded-lg text-lg shadow-2xl hover:shadow-iron-gold/50 transition-all duration-300 hover:scale-105 flex items-center gap-2"
          >
            Start Your Journey
            <ArrowDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
          </a>

          <a
            href="#programs"
            className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-lg text-lg border-2 border-iron-gold/50 hover:bg-iron-gold/20 hover:border-iron-gold transition-all duration-300"
          >
            Explore Programs
          </a>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-iron-gold/20 hover:border-iron-gold/50 transition-all duration-300">
            <div className="text-3xl font-bold text-iron-gold mb-2">1000+</div>
            <div className="text-gray-300">Leaders Empowered</div>
          </div>
          <div className="p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-iron-gold/20 hover:border-iron-gold/50 transition-all duration-300">
            <div className="text-3xl font-bold text-iron-gold mb-2">24/7</div>
            <div className="text-gray-300">AI-Powered Guidance</div>
          </div>
          <div className="p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-iron-gold/20 hover:border-iron-gold/50 transition-all duration-300">
            <div className="text-3xl font-bold text-iron-gold mb-2">100%</div>
            <div className="text-gray-300">Strategic Excellence</div>
          </div>
        </div>
      </div>
    </section>
  );
}
