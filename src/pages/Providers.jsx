import { useState } from "react";
import api from "../services/api";
import { validarRut } from "../utils/validateRut";
import { formatearRut } from "../utils/formatearRut";

function Providers() {
  const [rut, setRut] = useState("");
  const [proveedor, setProveedor] = useState(null);
  const [loading, setLoading] = useState(false);

  const buscar = async () => {
    const error = validarRut(rut);

    if (error) {
      alert(error);
      return;
    }

    try {
      setLoading(true);

      const response = await api.get("/Empresas/BuscarProveedor", {
        params: {
          rutempresaproveedor: formatearRut(rut),
          ticket: "2566654F-A053-4A2A-9E49-74D96AFD1DAD",
        },
      });

      setProveedor(response.data.listaEmpresas?.[0] ?? null);

      if (!response.data.listaEmpresas?.length) {
        alert("Proveedor no encontrado");
      }
    } catch (error) {
      console.error(error);
      console.log(error.response?.data);

      alert("Proveedor no encontrado");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-slate-900 mb-6">
        Buscar Proveedor
      </h1>

      <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <label
              htmlFor="rut"
              className="block mb-1 text-sm font-medium text-slate-700"
            >
              RUT del proveedor
            </label>

            <input
              id="rut"
              type="text"
              value={rut}
              onChange={(e) => setRut(e.target.value)}
              placeholder="Sin puntos y con guión (12345678-9)"
              aria-label="RUT del proveedor"
              aria-required="true"
              className="
      w-full rounded-lg border border-slate-300
      px-3 py-2
      focus:outline-none
      focus:ring-2
      focus:ring-blue-500
    "
            />
          </div>

          <button
            onClick={buscar}
            disabled={loading}
            className="
            cursor-pointer
            rounded-lg bg-blue-800
            px-5 py-2
            font-medium text-white
            hover:bg-blue-900
            transition-colors
            disabled:opacity-50
            disabled:cursor-not-allowed
          "
          >
            Buscar
          </button>
        </div>
      </div>

      {loading && (
        <div className="mt-6 text-center text-slate-500">
          Cargando proveedor...
        </div>
      )}

      {proveedor && (
        <div className="mt-6 bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">
            Información del proveedor
          </h2>

          <div className="space-y-2 text-slate-600">
            <p>
              <span className="font-medium text-slate-800">Nombre:</span>{" "}
              {proveedor.NombreEmpresa}
            </p>

            <p>
              <span className="font-medium text-slate-800">Código:</span>{" "}
              {proveedor.CodigoEmpresa}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Providers;
