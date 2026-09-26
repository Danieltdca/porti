import { useState } from 'react'

const links = [
  { label: 'Projetos', href: '#projetos' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Contato', href: '#contato' },
]

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-cream/90 backdrop-blur border-b border-graylight">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <span className="font-extrabold tracking-tight text-lg">
          DANIEL<span className="text-greenaccent">.TECH</span>
        </span>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-greenaccent transition-colors">
              {l.label}
            </a>
          ))}
          <a
            href="#contato"
            className="bg-black text-white px-4 py-2 rounded-full hover:bg-greenaccent transition-colors"
          >
            Vamos conversar ↗
          </a>
        </nav>

        <button
          className="md:hidden text-2xl leading-none"
          aria-label="Abrir menu"
          onClick={() => setOpen((v) => !v)}
        >
          ☰
        </button>
      </div>

      {open && (
        <div className="md:hidden flex flex-col gap-4 px-6 pb-6 text-sm font-medium bg-cream border-b border-graylight">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a href="#contato" className="bg-black text-white px-4 py-2 rounded-full text-center">
            Vamos conversar ↗
          </a>
        </div>
      )}
    </header>
  )
}
