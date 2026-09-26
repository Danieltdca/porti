export default function Hero() {
  return (
    <section className="max-w-6xl mx-auto px-6 pt-32 pb-20 grid md:grid-cols-2 gap-12 items-center">
      <div>
        <p className="text-xs tracking-widest text-graytxt mb-6">WEB DEVELOPMENT / DESIGN / DIGITAL</p>
        <h1 className="font-serif text-5xl md:text-6xl leading-[1.05] mb-6">
          Eu transformo ideias em <span className="text-greenaccent">experiências digitais</span>.
        </h1>
        <p className="text-graytxt text-lg leading-relaxed mb-8 max-w-md">
          Sites rápidos, responsivos e personalizados para profissionais e empresas que
          querem uma presença digital à altura do próprio negócio.
        </p>
        <div className="flex flex-wrap gap-4 mb-8">
          <a
            href="#projetos"
            className="border border-black px-6 py-3 rounded-full font-medium hover:bg-black hover:text-white transition-colors"
          >
            Ver projetos ↘
          </a>
          <a
            href="#contato"
            className="bg-greenaccent text-white px-6 py-3 rounded-full font-medium hover:bg-greenlight transition-colors"
          >
            Começar um projeto ↗
          </a>
        </div>
        <div className="flex items-center gap-2 text-sm text-graytxt">
          <span className="w-2 h-2 rounded-full bg-greenaccent inline-block animate-pulse" />
          Disponível para novos projetos
        </div>
      </div>

      <div className="relative">
        <div className="bg-black rounded-2xl p-4 shadow-2xl">
          <div className="flex gap-1.5 mb-3">
            <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
          </div>
          <pre className="text-greenaccent text-xs md:text-sm font-mono leading-relaxed overflow-hidden">
{`const site = build({
  fast: true,
  responsive: true,
  client: "seu negócio"
});

site.launch();
// → pronto para receber visitantes`}
          </pre>
        </div>
        <div className="absolute -bottom-6 -left-6 bg-white border border-graylight rounded-xl px-5 py-4 shadow-lg hidden sm:block">
          <p className="text-2xl font-extrabold">
            100<span className="text-greenaccent">%</span>
          </p>
          <p className="text-xs text-graytxt">responsivo</p>
        </div>
      </div>
    </section>
  )
}
