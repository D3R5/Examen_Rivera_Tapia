import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-blue-900 text-white shadow-sm">
      <div className="container mx-auto flex items-center gap-6 px-4 py-4">
        <Link
          to="/"
          className="font-medium hover:text-blue-200 transition-colors"
        >
          Inicio
        </Link>

        <Link
          to="/licitaciones"
          className="font-medium hover:text-blue-200 transition-colors"
        >
          Licitaciones
        </Link>

        <Link
          to="/proveedores"
          className="font-medium hover:text-blue-200 transition-colors"
        >
          Proveedores
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
