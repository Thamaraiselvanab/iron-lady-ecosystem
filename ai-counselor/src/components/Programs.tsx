import { Target, Users, Trophy, ArrowRight, Check } from 'lucide-react';

const programs = [
  {
    icon: Target,
    title: 'Leadership Essentials',
    duration: '4 weeks',
    description: 'Build your foundation with core strategic leadership principles and tactics.',
    features: [
      'Strategic thinking framework',
      'Decision-making mastery',
      'Leadership presence',
      'Tactical planning basics',
    ],
    highlight: 'Perfect for emerging leaders',
  },
  {
    icon: Users,
    title: '100 Board Members',
    duration: '6 months',
    description: 'Expand your influence and build a powerful network of strategic advisors.',
    features: [
      'Executive networking',
      'Board-level communication',
      'Strategic partnerships',
      'Influence & negotiation',
    ],
    highlight: 'Most popular program',
    featured: true,
  },
  {
    icon: Trophy,
    title: 'Master of Business Warfare',
    duration: '1 year',
    description: 'Become an elite strategist with advanced business warfare tactics and leadership.',
    features: [
      'Advanced war tactics',
      'Competitive strategy',
      'Crisis management',
      'Legacy building',
    ],
    highlight: 'Elite transformation',
  },
];

export default function Programs() {
  return (
    <section id="programs" className="relative py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Transform Your Leadership Journey
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Choose the program that aligns with your ambitions and accelerate your path to strategic excellence
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {programs.map((program) => (
            <div
              key={program.title}
              className={`relative group ${
                program.featured ? 'md:-mt-4 md:mb-4' : ''
              }`}
            >
              {program.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                  <span className="px-4 py-2 bg-gradient-to-r from-iron-gold to-yellow-400 text-iron-purple text-sm font-bold rounded-full shadow-lg">
                    MOST POPULAR
                  </span>
                </div>
              )}

              <div
                className={`h-full bg-gradient-to-br ${
                  program.featured
                    ? 'from-iron-gold/20 to-yellow-500/20 border-2 border-iron-gold shadow-2xl shadow-iron-gold/20'
                    : 'from-white/5 to-white/10 border border-iron-gold/20'
                } backdrop-blur-lg rounded-2xl p-8 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:border-iron-gold/50`}
              >
                <div className="flex items-center justify-between mb-6">
                  <div
                    className={`w-14 h-14 ${
                      program.featured ? 'bg-iron-gold' : 'bg-iron-gold/20'
                    } rounded-xl flex items-center justify-center`}
                  >
                    <program.icon
                      className={`w-7 h-7 ${
                        program.featured ? 'text-iron-purple' : 'text-iron-gold'
                      }`}
                    />
                  </div>
                  <span
                    className={`text-sm font-semibold px-3 py-1 rounded-full ${
                      program.featured
                        ? 'bg-iron-gold text-iron-purple'
                        : 'bg-iron-gold/20 text-iron-gold'
                    }`}
                  >
                    {program.duration}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-white mb-3">
                  {program.title}
                </h3>

                <p className="text-gray-300 mb-6 leading-relaxed">
                  {program.description}
                </p>

                <div className="space-y-3 mb-8">
                  {program.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-3">
                      <div className="w-5 h-5 bg-iron-gold/20 rounded-full flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-iron-gold" />
                      </div>
                      <span className="text-gray-200 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-6 border-t border-iron-gold/20">
                  <p className="text-iron-gold text-sm font-semibold mb-4">
                    {program.highlight}
                  </p>
                  <button
                    className={`w-full py-3 px-6 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all duration-300 ${
                      program.featured
                        ? 'bg-gradient-to-r from-iron-gold to-yellow-400 text-iron-purple hover:shadow-lg hover:shadow-iron-gold/50'
                        : 'bg-white/10 text-white border border-iron-gold/30 hover:bg-iron-gold/20 hover:border-iron-gold'
                    }`}
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-300 mb-6">
            Not sure which program is right for you?
          </p>
          <a
            href="#ai-tool"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-lg border-2 border-iron-gold/50 hover:bg-iron-gold/20 hover:border-iron-gold transition-all duration-300"
          >
            Consult Our AI Advisor
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
