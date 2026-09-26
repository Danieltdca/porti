import { projects } from '../data/projects.js'

export default function Projects() {
  return (
    <section id="projetos" className="max-w-6xl mx-auto px-6 py-24">
      <p className="text-xs tracking-widest text-graytxt mb-4">SELECTED WORK</p>
      <h2 className="font-serif text-4xl md:text-5xl mb-6">Projetos que falam por si.</h2>
      <p className="text-graytxt max-w-lg mb-16">
        Cada projeto nasce de uma necessidade diferente. O objetivo é transformar essa
        necessidade em uma experiência digital clara, funcional e memorável.
      </p>

      <div className="flex flex-col gap-24">
        {projects.map((p) => (
          <article key={p.num} className="grid md:grid-cols-2 gap-8 items-center">
            <div className="aspect-video bg-graylight rounded-xl border border-graylight flex items-center justify-center text-graytxt text-sm overflow-hidden order-1 md:order-none">
              <img
                src={p.image}
                alt={p.title}
                className="w-full h-full object-cover"
                onError={(e) => { e.currentTarget.style.display = 'none' }}
              />
            </div>
            <div>
              <span className="text-xs text-graytxt">{p.num}</span>
              <h3 className="font-serif text-2xl mt-2 mb-1">{p.title}</h3>
              <p className="text-sm text-greenaccent mb-3">{p.type}</p>
              <p className="text-graytxt mb-4">{p.desc}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {p.tech.map((t) => (
                  <span key={t} className="text-xs border border-graylight rounded-full px-3 py-1">
                    {t}
                  </span>
                ))}
              </div>
              <a href={p.link} className="text-sm font-medium hover:text-greenaccent">
                Ver projeto ↗
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
