export default function Contact() {
  return (
    <section id="contato" className="bg-black text-white py-24 px-6 text-center">
      <p className="font-serif text-3xl md:text-4xl mb-6 max-w-xl mx-auto">
        Tem um projeto em mente? Vamos conversar.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        
          <a href="https://wa.me/5527988139684"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-greenaccent px-8 py-3 rounded-full font-medium hover:bg-greenlight transition-colors" >
          WhatsApp ↗
        </a>
        
          <a href="https://www.instagram.com/pater.tech/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block border border-white/30 px-8 py-3 rounded-full font-medium hover:border-white transition-colors"
        >
          Instagram ↗
        </a>
      </div>
    </section>
  )
}