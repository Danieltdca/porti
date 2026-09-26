export default function Footer() {
  return (
    <footer className="py-8 text-center text-xs text-graytxt border-t border-graylight">
      <div className="flex justify-center gap-4 mb-3">
        <a href="https://wa.me/5527988139684" target="_blank" rel="noopener noreferrer" className="hover:text-greenaccent">
          WhatsApp
        </a>
        <a href="https://www.instagram.com/pater.tech/" target="_blank" rel="noopener noreferrer" className="hover:text-greenaccent">
          Instagram
        </a>
      </div>
      © {new Date().getFullYear()} Daniel.dev — Todos os direitos reservados.
    </footer>
  )
}