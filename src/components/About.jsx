import about from '@/content/about.json'

export default function About() {
  return (
    <section id="about" className="bg-white section-padding">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-dark mb-6">
            {about.title}
          </h2>
          <p className="text-lg text-brand-medium mb-4">
            {about.description}
          </p>
          <p className="text-lg text-brand-dark font-medium mb-4">
            {about.highlight}
          </p>
          <p className="text-lg text-brand-medium">
            {about.europe}
          </p>
        </div>
      </div>
    </section>
  )
}
