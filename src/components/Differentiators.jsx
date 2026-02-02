import differentiators from '@/content/differentiators.json'

export default function Differentiators() {
  return (
    <section id="differentiators" className="bg-white section-padding">
      <div className="container-custom">
        {/* Main Differentiator */}
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-dark mb-4">
            {differentiators.title}
          </h2>
          <p className="text-xl text-brand-dark font-medium mb-4">
            {differentiators.subtitle}
          </p>
          <p className="text-lg text-brand-medium">
            {differentiators.description}
          </p>
        </div>

        {/* Investor Points */}
        <div className="bg-brand-dark text-white p-8 md:p-12 rounded-lg mb-8">
          <h3 className="text-xl font-display font-bold mb-4">
            {differentiators.points.title}
          </h3>
          <ul className="grid md:grid-cols-2 gap-3">
            {differentiators.points.list.map((point) => (
              <li key={point} className="flex items-center gap-2">
                <svg className="w-5 h-5 text-gold" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                {point}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-gold font-medium text-lg">
            {differentiators.highlight}
          </p>
        </div>

        {/* Why Invest */}
        <div className="bg-brand-light p-8 rounded-lg mb-8">
          <h3 className="text-xl font-display font-bold text-brand-dark mb-4">
            {differentiators.whyInvest.title}
          </h3>
          <p className="text-brand-medium">
            {differentiators.whyInvest.description}
          </p>
        </div>

        {/* Grid of Features */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Models */}
          <div className="bg-brand-light p-6 rounded-lg">
            <h3 className="text-xl font-display font-bold text-brand-dark mb-3">
              {differentiators.models.title}
            </h3>
            <p className="text-brand-medium">
              {differentiators.models.description}
            </p>
          </div>

          {/* Why Portugal */}
          <div className="bg-brand-light p-6 rounded-lg">
            <h3 className="text-xl font-display font-bold text-brand-dark mb-3">
              {differentiators.whyPortugal.title}
            </h3>
            <p className="text-brand-medium">
              {differentiators.whyPortugal.description}
            </p>
          </div>
        </div>

        {/* Security Section */}
        <div className="mt-8 bg-brand-dark text-white p-8 rounded-lg">
          <h3 className="text-xl font-display font-bold mb-4">
            {differentiators.security.title}
          </h3>
          <p className="text-gray-300 mb-4">
            {differentiators.security.description}
          </p>
          <ul className="space-y-2 mb-4">
            {differentiators.security.points.map((point) => (
              <li key={point} className="flex items-start gap-2">
                <svg className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <p className="text-gold font-medium">
            {differentiators.security.note}
          </p>
        </div>
      </div>
    </section>
  )
}
