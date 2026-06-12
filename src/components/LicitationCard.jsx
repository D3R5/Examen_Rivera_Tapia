import { Link } from "react-router-dom";

function LicitationCard({ licitacion }) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
      <h2 className="text-lg font-semibold text-slate-900 mb-3 line-clamp-2">
        {licitacion.Nombre}
      </h2>

      <div className="space-y-1 text-sm text-slate-600">
        <p>
          <span className="font-medium text-slate-800">Código:</span>{" "}
          {licitacion.CodigoExterno}
        </p>

        <p>
          <span className="font-medium text-slate-800">Estado:</span>{" "}
          {licitacion.CodigoEstado}
        </p>

        <p>
          <span className="font-medium text-slate-800">Cierre:</span>{" "}
          {new Date(licitacion.FechaCierre).toLocaleDateString("es-CL")}
        </p>
      </div>

      <Link
        to={`/licitacion/${licitacion.CodigoExterno}`}
        state={{ licitacion }}
        className="
          inline-flex items-center mt-4
          rounded-lg bg-blue-800
          px-4 py-2 text-sm font-medium text-white
          hover:bg-blue-900
          transition-colors
        "
      >
        Ver detalle
      </Link>
    </div>
  );
}

export default LicitationCard;
