export default function About() {
  return (
    <section className="bg-black py-20 text-white">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-yellow-400">
          Sobre a Bros Store
        </h2>

        <p className="mt-8 text-lg text-gray-300 leading-8">
          A Bros Store nasceu para oferecer roupas, calçados e acessórios
          com qualidade, estilo e personalidade. Nosso objetivo é levar
          produtos modernos para quem gosta de se vestir bem e com confiança.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-12">
          <div className="border border-yellow-500 rounded-2xl p-6">
            <h3 className="text-yellow-400 text-xl font-bold">Qualidade</h3>
            <p className="mt-3 text-gray-300">
              Produtos cuidadosamente selecionados.
            </p>
          </div>

          <div className="border border-yellow-500 rounded-2xl p-6">
            <h3 className="text-yellow-400 text-xl font-bold">Estilo</h3>
            <p className="mt-3 text-gray-300">
              As melhores tendências da moda.
            </p>
          </div>

          <div className="border border-yellow-500 rounded-2xl p-6">
            <h3 className="text-yellow-400 text-xl font-bold">Atendimento</h3>
            <p className="mt-3 text-gray-300">
              Atendimento rápido pelo WhatsApp.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}