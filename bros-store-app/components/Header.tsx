export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-black border-b border-yellow-500">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        <h1 className="text-3xl font-extrabold text-yellow-400">
          Bros Store
        </h1>

        <nav className="hidden md:flex gap-8 text-white font-medium">
          <a href="#">Início</a>
          <a href="#">Produtos</a>
          <a href="#">Sobre</a>
          <a href="#">Contato</a>
        </nav>

      </div>
    </header>
  );
}

