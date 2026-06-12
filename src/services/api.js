import axios from "axios";

const api = axios.create({
  baseURL: "https://api.mercadopublico.cl/servicios/v1/publico"
});

export default api;