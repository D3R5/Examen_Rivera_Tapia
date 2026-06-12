export function formatearRut(rut) {
  const limpio = rut.replace(/\./g, "");

  const [numero, dv] = limpio.split("-");

  return (
    Number(numero).toLocaleString("es-CL") +
    "-" +
    dv.toUpperCase()
  );
}