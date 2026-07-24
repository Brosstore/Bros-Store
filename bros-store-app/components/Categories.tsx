export default function Categories() {
  const categorias = [
    "👕 Roupas",
    "👟 Calçados",
    "🧢 Acessórios",
  ];

  return (
    <section className="bg-zinc-950 py-16">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-yellow-400 mb-10">
          Categorias
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {categorias.map((categoria) => (
            <div
              key={categoria}
              className="rounded-2xl border border-yellow-500 p-10 text-center hover:scale-105 duration-300"
            >
              <h3 className="text-2xl font-bold text-white">
                {categoria}
              </h3>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
