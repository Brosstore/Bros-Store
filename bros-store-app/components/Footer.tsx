export default function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-yellow-500 text-white">
      <div className="max-w-7xl mx-auto px-6 py-12">

        <h2 className="text-3xl font-bold text-yellow-400">
          Bros Store
        </h2>

        <p className="mt-4 text-gray-300">
          Roupas, calçados e acessórios para quem tem estilo.
        </p>

        <div className="mt-8 space-y-2 text-gray-300">
          <p>📍 São Luís - MA</p>
          <p>📞 (98) 98510-6065</p>
          <p>📧 contatobrosstore@gmail.com</p>
          <p>📷 Instagram: @bros_store__</p>
        </div>

        <div className="mt-10 border-t border-zinc-800 pt-6 text-center text-gray-500">
          © 2026 Bros Store. Todos os direitos reservados.
        </div>

      </div>
    </footer>
  );
}