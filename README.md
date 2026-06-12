# LicitaSeguro

Aplicación web desarrollada en React que permite consultar información pública de licitaciones y proveedores mediante el consumo de la API de Mercado Público.

## Descripción

LicitaSeguro es una plataforma que facilita la consulta de licitaciones públicas en Chile, permitiendo a los usuarios:

* Consultar licitaciones disponibles.
* Filtrar licitaciones por fecha y estado.
* Visualizar el detalle completo de una licitación.
* Buscar proveedores mediante RUT.
* Acceder a la información desde distintos dispositivos gracias a su diseño responsivo.

---

## Tecnologías Utilizadas

* Vite + React.js
* Node.js
* React Router DOM
* Axios
* Tailwind CSS
* React DatePicker
* JavaScript (ES6+)
* HTML5
* CSS3

---

## Características

### Inicio

Página principal corporativa de LicitaSeguro.

### Licitaciones

* Consulta de licitaciones desde Mercado Público.
* Filtro por fecha.
* Filtro por estado.
* Paginación automática cuando existen más de 10 resultados.

### Detalle de Licitación

* Información general.
* Organismo comprador.
* Fechas relevantes.
* Ítems solicitados.
* Proveedores adjudicados.

### Búsqueda de Proveedores

* Consulta mediante RUT.
* Validación de formato.
* Visualización de datos del proveedor.

### Accesibilidad

* Uso de etiquetas Label.
* Atributos ARIA.
* Navegación por teclado.
* Indicadores visuales de foco.

### Experiencia de Usuario

* Loader durante solicitudes HTTP.
* Manejo de errores.
* Diseño responsivo para móviles, tablets y escritorio.

---

## Instalación

### Clonar repositorio

```bash
git clone https://github.com/usuario/licitaseguro.git
```

### Ingresar al proyecto

```bash
cd licitaseguro
```

### Instalar dependencias

```bash
npm install
```

### Ejecutar proyecto

```bash
npm run dev
```

La aplicación quedará disponible en:

```bash
http://localhost:5173
```

---

## Dependencias Principales

```bash
npm install axios
npm install react-router-dom
npm install react-datepicker
npm install date-fns
npm install -D tailwindcss
```

---

## API Utilizada

Mercado Público

https://api.mercadopublico.cl/

Endpoints utilizados:

### Listado de Licitaciones

```http
GET /licitaciones.json
```

### Detalle de Licitación

```http
GET /licitaciones.json?codigo={codigo}
```

### Búsqueda de Proveedor

```http
GET /Empresas/BuscarProveedor
```

---

## Validaciones Implementadas

* Fecha obligatoria para búsqueda.
* Validación de formato RUT.
* Manejo de respuestas vacías.
* Manejo de errores del servidor.
* Manejo de problemas de conexión.

---

## Autores

Desarrollado por Diego Rivera y Luis Tapia

Proyecto desarrollado para el Examen 3 de Desarrollo Frontend.

Instituto Profesional San Sebastián.
