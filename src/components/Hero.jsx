import hero from '@/content/hero.json'

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center bg-brand-dark text-white pt-20">
      <div className="container-custom section-padding">
        <div className="max-w-4xl">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6 animate-fade-in">
            {hero.title}
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-4 animate-slide-up">
            {hero.subtitle}
          </p>
          <p className="text-base md:text-lg text-gray-400 mb-8 animate-slide-up">
            {hero.description}
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8 animate-slide-up">
            {hero.stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-gold">{stat.value}</div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 animate-slide-up">
            <a
              href={hero.cta.primary.link}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gold text-brand-dark px-6 py-3 rounded-lg font-medium hover:bg-gold-light transition-colors text-center"
            >
              {hero.cta.primary.text}
            </a>
            <a href={hero.cta.secondary.link} className="border-2 border-white text-white px-6 py-3 rounded-lg font-medium hover:bg-white hover:text-brand-dark transition-colors text-center">
              {hero.cta.secondary.text}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
