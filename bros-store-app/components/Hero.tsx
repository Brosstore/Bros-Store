export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-black via-zinc-900 to-black text-white">
      <div className="max-w-7xl mx-auto px-6 py-20 text-center">

        <p className="text-yellow-400 font-semibold uppercase tracking-widest">
          Bem-vindo à Bros Store
        </p>

        <h2 className="mt-4 text-5xl font-extrabold">
          Vista seu estilo.
        </h2>

        <h2 className="text-5xl font-extrabold text-yellow-400">
          Destaque sua personalidade.
        </h2>

        <p className="mt-6 max-w-2xl mx-auto text-gray-300 text-lg">
          Roupas, calçados e acessórios para quem busca qualidade,
          autenticidade e muito estilo.
        </p>

        <div className="mt-10 flex justify-center gap-4">
          <a
            href="https://wa.me/5598985106065"
            className="rounded-xl bg-yellow-400 px-8 py-4 font-bold text-black"
          >
            Comprar pelo WhatsApp
          </a>

          <a
            href="https://instagram.com/bros_store__"
            className="rounded-xl border border-yellow-400 px-8 py-4"
          >
            Instagram
          </a>
        </div>

      </div>
    </section>
  );
}
