const links = ['Privacy', 'Terms', 'Support', 'Press']

function Footer() {
  return (
    <footer className="border-t border-black/5">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 py-10 text-sm text-neutral-500 sm:flex-row">
        <p>© 2026 Aura. A fictional product.</p>
        <nav className="flex gap-6" aria-label="Footer">
          {links.map((link) => (
            <a key={link} href="#" className="transition-colors hover:text-neutral-900">
              {link}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  )
}

export default Footer