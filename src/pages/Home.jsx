import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="bg-slate-50">
      <section className="container mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium mb-4">
              Plataforma de consulta pública - IPSS
            </span>

            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 leading-tight mb-6">
              Consulta licitaciones y proveedores de forma simple
            </h1>

            <p className="text-lg text-slate-600 mb-8">
              Explora información de Mercado Público, revisa detalles de
              licitaciones y encuentra proveedores de manera rápida, intuitiva y
              centralizada.
            </p>

            <div className="flex gap-4 flex-wrap">
              <Link
                to="/licitaciones"
                className="bg-blue-800 hover:bg-blue-900 text-white px-6 py-3 rounded-lg font-medium transition"
              >
                Ver licitaciones
              </Link>

              <Link
                to="/proveedores"
                className="border border-slate-300 hover:bg-slate-100 px-6 py-3 rounded-lg font-medium transition"
              >
                Buscar proveedores
              </Link>
            </div>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?q=80&w=1172&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Gestión de licitaciones"
              className="rounded-2xl shadow-xl w-full object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
