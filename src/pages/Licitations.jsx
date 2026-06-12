import { useState } from "react";
import api from "../services/api";
import Loader from "../components/Loader";
import LicitationCard from "../components/LicitationCard";
import Pagination from "../components/Pagination";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { registerLocale } from "react-datepicker";
import { es } from "date-fns/locale";
registerLocale("es", es);

function Licitations() {
  const [fechaSeleccionada, setFechaSeleccionada] = useState(null);
  const [fecha, setFecha] = useState("");

  const [licitaciones, setLicitaciones] = useState([]);
  const [loading, setLoading] = useState(false);

  const [estado, setEstado] = useState("");

  const [page, setPage] = useState(1);

  const itemsPerPage = 10;

  const buscar = async () => {
    if (!fecha) {
      alert("Debe seleccionar una fecha en el calendario");
      return;
    }

    try {
      setLoading(true);

      const response = await api.get(`/licitaciones.json`, {
        params: {
          fecha,
          estado,
          ticket: "2566654F-A053-4A2A-9E49-74D96AFD1DAD",
        },
      });
      const listado = response.data.Listado || [];

      if (listado.length === 0) {
        alert("No se encontraron licitaciones para la búsqueda");
      }

      setLicitaciones(listado);
      setPage(1);
      console.log(response.data);
      console.log(response.data.Listado[0]);
    } catch (error) {
      if (error.response) {
        alert("La API respondió con un error.");
      } else if (error.request) {
        alert("No se pudo conectar con el servidor.");
      } else {
        alert("Ocurrió un error inesperado.");
      }
    } finally {
      setLoading(false);
    }
  };

  const last = page * itemsPerPage;

  const first = last - itemsPerPage;

  const currentItems = licitaciones.slice(first, last);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-slate-900 mb-6">Licitaciones</h1>

      <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm mb-8">
        <div className="flex flex-col md:flex-row gap-4">
          <DatePicker
            locale="es"
            selected={fechaSeleccionada}
            onChange={(date) => {
              setFechaSeleccionada(date);

              if (date) {
                const dia = String(date.getDate()).padStart(2, "0");
                const mes = String(date.getMonth() + 1).padStart(2, "0");
                const anio = date.getFullYear();

                setFecha(`${dia}${mes}${anio}`);
              }
            }}
            dateFormat="dd/MM/yyyy"
            placeholderText="Seleccione una fecha"
            className="
            cursor-pointer w-full rounded-lg border border-slate-300
            px-3 py-2
            focus:outline-none focus:ring-2
            focus:ring-blue-500 focus:border-blue-500
          "
          />

          <select
            value={estado}
            onChange={(e) => setEstado(e.target.value)}
            className="
            cursor-pointer w-full md:w-60 rounded-lg border border-slate-300
            px-3 py-2
            focus:outline-none focus:ring-2
            focus:ring-blue-500 focus:border-blue-500
          "
          >
            <option value="">Seleccione estado</option>
            <option value="publicada">Publicada</option>
            <option value="cerrada">Cerrada</option>
            <option value="adjudicada">Adjudicada</option>
            <option value="desierta">Desierta</option>
          </select>

          <button
            onClick={buscar}
            disabled={loading}
            aria-label="Buscar licitaciones"
            className="
            cursor-pointer rounded-lg bg-blue-800 px-5 py-2.5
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

      {loading && <Loader />}

      {!loading && licitaciones.length > 0 && (
        <p className="text-sm text-slate-500 mb-4">
          {licitaciones.length} licitación(es) encontrada(s)
        </p>
      )}

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {currentItems.map((item) => (
          <LicitationCard key={item.CodigoExterno} licitacion={item} />
        ))}
      </div>

      <div className="mt-8">
        <Pagination
          currentPage={page}
          setCurrentPage={setPage}
          totalPages={Math.ceil(licitaciones.length / itemsPerPage)}
        />
      </div>
    </div>
  );
}

export default Licitations;
