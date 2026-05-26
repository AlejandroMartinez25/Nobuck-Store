# Nobuck Store — E-commerce Landing Page

Stack completo: **Vite + React + Tailwind CSS + Node.js/Express + MongoDB**

---

## Estructura del proyecto

```
nobuck-store/
├── frontend/          # Vite + React + Tailwind
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   ├── ProductModal.jsx
│   │   │   ├── ProductsSection.jsx
│   │   │   ├── CartSidebar.jsx
│   │   │   ├── CheckoutModal.jsx
│   │   │   └── Sections.jsx
│   │   ├── store/
│   │   │   └── cartStore.js    # Zustand (persistente)
│   │   ├── utils/
│   │   │   ├── api.js
│   │   │   └── format.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   └── ...
└── backend/           # Express + MongoDB
    └── src/
        ├── models/
        │   └── Order.js
        ├── controllers/
        │   └── orderController.js
        ├── routes/
        │   └── orders.js
        └── index.js
```

---

## Requisitos previos

- **Node.js** >= 18
- **MongoDB** (local o Atlas)
- **npm** >= 8

---

## Instalacion

### 1. Clonar e instalar dependencias

```bash
# Instalar todo de una vez
npm run install:all

# O manualmente:
cd frontend && npm install
cd ../backend && npm install
```

### 2. Configurar variables de entorno del backend

```bash
cd backend
cp .env.example .env
# Editar .env con tu URI de MongoDB
```

Contenido del `.env`:
```
PORT=4000
MONGODB_URI=mongodb://localhost:27017/nobuck_store
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

### 3. Para MongoDB Atlas (nube)

Reemplaza `MONGODB_URI` con:
```
MONGODB_URI=mongodb+srv://<usuario>:<password>@cluster.mongodb.net/nobuck_store
```

---

## Ejecutar en desarrollo

```bash
# Desde la raiz — corre frontend y backend simultaneamente
npm run dev

# O por separado:
npm run dev:frontend   # Puerto 5173
npm run dev:backend    # Puerto 4000
```

---

## API Endpoints

| Metodo | Ruta | Descripcion |
|--------|------|-------------|
| GET | /api/health | Estado de la API |
| POST | /api/orders | Crear pedido |
| GET | /api/orders | Listar pedidos (paginado) |
| GET | /api/orders/:id | Obtener pedido por ID o numero |
| PATCH | /api/orders/:id/status | Actualizar estado |
| GET | /api/orders/stats | Estadisticas |

### Query params para GET /api/orders

- `page` — Pagina (default: 1)
- `limit` — Items por pagina (default: 20)
- `status` — Filtrar por estado
- `email` — Filtrar por email del cliente

---

## Funcionalidades

- **Productos**: Carga los primeros 10 productos de `https://nobuck.co/products.json`
- **Busqueda**: Filtrado en tiempo real por nombre, tipo y vendedor
- **Ordenamiento**: Por precio y nombre
- **Carrito**: Persistente en localStorage via Zustand
- **Checkout**: Flujo de 3 pasos (Informacion, Envio, Pago)
- **Pedidos**: Guardados en MongoDB con toda la informacion
- **Responsive**: Optimizado para movil y escritorio

---

## Construccion para produccion

```bash
# Compilar frontend
npm run build

# El backend se puede servir con PM2 o similar
```

---

## Tecnologias

| Area | Tecnologia |
|------|-----------|
| Frontend framework | React 18 |
| Build tool | Vite 5 |
| Estilos | Tailwind CSS 3 |
| Estado global | Zustand |
| Iconos | Lucide React |
| HTTP | Axios |
| Notificaciones | React Hot Toast |
| Backend | Express 4 |
| Base de datos | MongoDB + Mongoose |
| Seguridad | Helmet, Rate limiting, CORS |
