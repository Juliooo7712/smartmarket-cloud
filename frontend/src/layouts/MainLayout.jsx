import { Outlet } from "react-router-dom";
import { FaShoppingCart, FaHistory, FaCog } from "react-icons/fa";

export default function MainLayout() {
  return (
    <div className="min-h-screen flex bg-slate-950 text-white">
      
      <aside className="w-72 bg-slate-900 border-r border-slate-800 p-6">
        
        <div className="mb-10">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            SmartMarket
          </h1>

          <p className="text-slate-400 mt-2">
            Cloud Grocery App
          </p>
        </div>

        <nav className="space-y-4">

          <a
            href="/"
            className="flex items-center gap-3 bg-slate-800 hover:bg-slate-700 transition p-4 rounded-2xl"
          >
            <FaShoppingCart />
            Dashboard
          </a>

          <a
            href="/history"
            className="flex items-center gap-3 hover:bg-slate-800 transition p-4 rounded-2xl"
          >
            <FaHistory />
            Historial
          </a>

          <a
            href="/settings"
            className="flex items-center gap-3 hover:bg-slate-800 transition p-4 rounded-2xl"
          >
            <FaCog />
            Configuración
          </a>

        </nav>

      </aside>

      <main className="flex-1 p-10">
        <Outlet />
      </main>

    </div>
  );
}
