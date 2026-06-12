import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../services/api";
import Loader from "../components/Loader";

function Detail() {
  const { codigo } = useParams();

  const [licitacion, setLicitacion] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const obtenerDetalle = async () => {
      try {
        const response = await api.get("/licitaciones.json", {
          params: {
            codigo,
            ticket: "2566654F-A053-4A2A-9E49-74D96AFD1DAD",
          },
        });

        setLicitacion(response.data.Listado[0]);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    obtenerDetalle();
  }, [codigo]);

  if (loading) {
    return <Loader />;
  }

  if (!licitacion) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
          <p className="text-slate-600 mb-4">
            No se encontró información de la licitación.
          </p>

          <Link
            to="/licitaciones"
            className="text-blue-800 hover:text-blue-900 font-medium"
          >
            Volver a licitaciones
          </Link>
        </div>
      </div>
    );
  }

  const proveedores = [
    ...new Map(
      (licitacion.Items?.Listado || [])
        .filter((item) => item.Adjudicacion?.RutProveedor)
        .map((item) => [
          item.Adjudicacion.RutProveedor,
          {
            rut: item.Adjudicacion.RutProveedor,
            nombre: item.Adjudicacion.NombreProveedor,
          },
        ]),
    ).values(),
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Detalle de Licitación</h1>

      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
        <h2 className="text-2xl font-semibold mb-4">{licitacion.Nombre}</h2>

        <div className="grid md:grid-cols-2 gap-4 mb-8 text-slate-700">
          <p>
            <strong>Código:</strong> {licitacion.CodigoExterno}
          </p>

          <p>
            <strong>Estado:</strong> {licitacion.Estado}
          </p>

          <p>
            <strong>Tipo:</strong> {licitacion.Tipo}
          </p>

          <p>
            <strong>Monto estimado:</strong> $
            {licitacion.MontoEstimado?.toLocaleString("es-CL")}
          </p>

          <p>
            <strong>Fuente financiamiento:</strong>{" "}
            {licitacion.FuenteFinanciamiento}
          </p>

          <p>
            <strong>Reclamos:</strong> {licitacion.CantidadReclamos}
          </p>
        </div>

        <div className="mb-6">
          <h3 className="text-xl font-semibold mb-2">Descripción</h3>

          <p>{licitacion.Descripcion}</p>
        </div>

        {licitacion.Comprador && (
          <div className="mb-6">
            <h3 className="text-xl font-semibold mb-2">Organismo Comprador</h3>

            <div className="grid md:grid-cols-2 gap-4">
              <p>
                <strong>Organismo:</strong>{" "}
                {licitacion.Comprador.NombreOrganismo}
              </p>

              <p>
                <strong>Unidad:</strong> {licitacion.Comprador.NombreUnidad}
              </p>

              <p>
                <strong>Comuna:</strong> {licitacion.Comprador.ComunaUnidad}
              </p>

              <p>
                <strong>Región:</strong> {licitacion.Comprador.RegionUnidad}
              </p>

              <p>
                <strong>Responsable:</strong>{" "}
                {licitacion.Comprador.NombreUsuario}
              </p>

              <p>
                <strong>Cargo:</strong> {licitacion.Comprador.CargoUsuario}
              </p>
            </div>
          </div>
        )}

        {licitacion.Fechas && (
          <div className="mb-6">
            <h3 className="text-xl font-semibold mb-2">Fechas Importantes</h3>

            <div className="grid md:grid-cols-2 gap-4">
              <p>
                <strong>Publicación:</strong>{" "}
                {new Date(licitacion.Fechas.FechaPublicacion).toLocaleString(
                  "es-CL",
                )}
              </p>

              <p>
                <strong>Cierre:</strong>{" "}
                {new Date(licitacion.Fechas.FechaCierre).toLocaleString(
                  "es-CL",
                )}
              </p>

              <p>
                <strong>Adjudicación:</strong>{" "}
                {licitacion.Fechas.FechaAdjudicacion
                  ? new Date(
                      licitacion.Fechas.FechaAdjudicacion,
                    ).toLocaleString("es-CL")
                  : "No disponible"}
              </p>
            </div>
          </div>
        )}

        {proveedores.length > 0 && (
          <div className="mb-6">
            <h3 className="text-xl font-semibold mb-2">
              Proveedores Adjudicados
            </h3>

            <div className="space-y-2">
              {proveedores.map((proveedor) => (
                <div key={proveedor.rut} className="border rounded p-3 ">
                  <p>
                    <strong>Proveedor:</strong> {proveedor.nombre}
                  </p>

                  <p>
                    <strong>RUT:</strong> {proveedor.rut}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {licitacion.Items?.Listado?.length > 0 && (
          <div className="mb-6">
            <h3 className="text-xl font-semibold mb-4">Ítems Solicitados</h3>

            <div className="space-y-3">
              {licitacion.Items.Listado.map((item) => (
                <div key={item.Correlativo} className="border rounded p-3">
                  <p className="font-semibold">{item.NombreProducto}</p>

                  <p className="text-sm text-gray-600">{item.Descripcion}</p>

                  <p className="mt-2">
                    <strong>Cantidad:</strong> {item.Cantidad}
                  </p>

                  {item.Adjudicacion && (
                    <>
                      <p>
                        <strong>Proveedor:</strong>{" "}
                        {item.Adjudicacion.NombreProveedor}
                      </p>

                      <p>
                        <strong>RUT:</strong> {item.Adjudicacion.RutProveedor}
                      </p>

                      <p>
                        <strong>Precio Unitario:</strong> $
                        {item.Adjudicacion.MontoUnitario?.toLocaleString(
                          "es-CL",
                        )}
                      </p>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex gap-4 mt-6">
          <Link
            to="/licitaciones"
            className="bg-gray-600 text-white px-4 py-2 rounded"
          >
            Volver
          </Link>

          <a
            href={`https://www.mercadopublico.cl/Procurement/Modules/RFB/DetailsAcquisition.aspx?idlicitacion=${licitacion.CodigoExterno}`}
            target="_blank"
            rel="noreferrer"
            className="bg-blue-800 text-white px-4 py-2 rounded"
          >
            Ver en Mercado Público
          </a>
        </div>
      </div>
    </div>
  );
}

export default Detail;
