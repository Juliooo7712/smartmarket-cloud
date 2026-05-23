import { motion } from "framer-motion";

export default function Dashboard() {

  const cards = [
    {
      title: "Mercado Semanal",
      items: 12,
    },
    {
      title: "Productos Pendientes",
      items: 8,
    },
    {
      title: "Comprados Hoy",
      items: 15,
    },
  ];

  return (
    <div>

      <div className="flex justify-between items-center mb-10">

        <div>
          <h1 className="text-5xl font-bold">
            Bienvenido 👋
          </h1>

          <p className="text-slate-400 mt-3 text-lg">
            Organiza tus compras inteligentes en la nube.
          </p>
        </div>

        <button className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:scale-105 transition px-6 py-4 rounded-2xl font-semibold shadow-2xl">
          + Nueva Lista
        </button>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {cards.map((card, index) => (

          <motion.div
            key={index}
            whileHover={{ scale: 1.03 }}
            className="
              bg-slate-900/70
              backdrop-blur-xl
              border border-slate-800
              rounded-3xl
              p-8
              shadow-2xl
            "
          >

            <h2 className="text-2xl font-bold mb-3">
              {card.title}
            </h2>

            <p className="text-slate-400 mb-6">
              Productos registrados
            </p>

            <div className="text-5xl font-bold text-cyan-400">
              {card.items}
            </div>

          </motion.div>

        ))}

      </div>

    </div>
  );
}
