export function validarRut(rut) {
  if (!rut.trim()) {
    return "Debe ingresar un RUT";
  }

  const regex = /^[0-9]{7,8}-[0-9kK]{1}$/;

  if (!regex.test(rut)) {
    return "Formato de RUT inválido. Debe ser 12345678-9";
  }

  return null;
}